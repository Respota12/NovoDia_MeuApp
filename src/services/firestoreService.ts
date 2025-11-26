import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc, setDoc } from 'firebase/firestore';
import { db } from './firebaseConfig';
import { auth } from './firebaseConfig';

export type Usuario = {
  id?: string;
  nome: string;
  idade?: number;
  habitos?: {
    beberAgua: boolean;
    caminhada30min: boolean;
  };
  uid?: string;
};

export async function salvarUsuario(usuario: Usuario): Promise<string> {
  try {
    const usuarioComUid = { ...usuario, uid: auth.currentUser?.uid };
    const docRef = await addDoc(collection(db, "usuarios"), usuarioComUid);
    return docRef.id;
  } catch (error: any) {
    console.error("Erro ao salvar usuário:", error);
    throw new Error("Não foi possível salvar o usuário.");
  }
}

export async function listarUsuarios(): Promise<Usuario[]> {
  try {
    const querySnapshot = await getDocs(collection(db, "usuarios"));
    return querySnapshot.docs.map(docSnap => ({ id: docSnap.id, ...docSnap.data() })) as Usuario[];
  } catch (error: any) {
    console.error("Erro ao listar usuários:", error);
    throw new Error("Não foi possível carregar os usuários.");
  }
}

export async function atualizarUsuario(id: string, dados: Partial<Usuario>) {
  try {
    const usuarioRef = doc(db, "usuarios", id);
    await updateDoc(usuarioRef, dados); // 🔹 usa updateDoc para atualizar apenas campos específicos
  } catch (error: any) {
    console.error("Erro ao atualizar usuário:", error);
    throw new Error("Não foi possível atualizar o usuário.");
  }
}

export async function deletarUsuario(id: string) {
  try {
    await deleteDoc(doc(db, "usuarios", id));
  } catch (error: any) {
    console.error("Erro ao deletar usuário:", error);
    throw new Error("Não foi possível deletar o usuário.");
  }
}
