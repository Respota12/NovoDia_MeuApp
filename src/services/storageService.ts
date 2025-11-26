import { getStorage, ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { auth } from './firebaseConfig';

export async function uploadImageFromUri(uri: string, fileName: string): Promise<string> {
  try {
    const storage = getStorage();
    const uid = auth.currentUser?.uid || "anon";
    const path = `usuarios/${uid}/${fileName}`;
    const storageRef = ref(storage, path);

    const response = await fetch(uri);
    const blob = await response.blob();

    await uploadBytes(storageRef, blob);
    return await getDownloadURL(storageRef);
  } catch (error: any) {
    console.error("Erro ao fazer upload:", error);
    throw new Error("Não foi possível enviar a imagem.");
  }
}

export async function deleteImage(fileName: string): Promise<void> {
  try {
    const storage = getStorage();
    const uid = auth.currentUser?.uid || "anon";
    const path = `usuarios/${uid}/${fileName}`;
    const storageRef = ref(storage, path);
    await deleteObject(storageRef);
  } catch (error: any) {
    console.error("Erro ao deletar imagem:", error);
    throw new Error("Não foi possível deletar a imagem.");
  }
}
