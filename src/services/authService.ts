import { auth, db } from './firebaseConfig';
import {
  createUserWithEmailAndPassword,
  updateProfile,
  updateEmail,
  updatePassword,
} from 'firebase/auth';
import { doc, setDoc, updateDoc } from 'firebase/firestore';

// Cadastro com nome
export async function signUp(email: string, senha: string, nome?: string) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
    const user = userCredential.user;

    // Atualiza o perfil com nome
    if (nome) {
      await updateProfile(user, { displayName: nome });
    }

    // Salva também no Firestore
    const ref = doc(db, "usuarios", user.uid);
    await setDoc(ref, {
      nome: nome || user.email,
      email: user.email,
      criadoEm: new Date().toISOString(),
    }, { merge: true });

    return user;
  } catch (error: any) {
    console.log("Erro no signUp:", error.code, error.message);
    if (error.code === "auth/email-already-in-use") throw new Error("Este email já está em uso.");
    if (error.code === "auth/invalid-email") throw new Error("Email inválido.");
    if (error.code === "auth/weak-password") throw new Error("A senha deve ter pelo menos 6 caracteres.");
    throw new Error(error.message || "Não foi possível cadastrar.");
  }
}

// Atualização de perfil
export async function updateUserProfile(
  user: any,
  { nome, email, senha }: { nome?: string; email?: string; senha?: string }
) {
  try {
    // Atualiza nome (displayName)
    if (nome) {
      await updateProfile(user, { displayName: nome });
    }

    // Atualiza email
    if (email && email !== user.email) {
      await updateEmail(user, email);
    }

    // Atualiza senha
    if (senha) {
      await updatePassword(user, senha);
    }

    // Atualiza Firestore
    const ref = doc(db, "usuarios", user.uid);
    await updateDoc(ref, {
      nome: nome || user.displayName,
      email: email || user.email,
    });

    return user;
  } catch (error: any) {
    console.log("Erro no updateUserProfile:", error.code, error.message);
    throw new Error(error.message || "Não foi possível atualizar o perfil.");
  }
}
