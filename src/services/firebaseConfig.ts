import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Configuração do seu projeto Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCOPcAEcDxbTdtfJPHdeZh5f81oVRxdi5o",
  authDomain: "meuappsaude-60832.firebaseapp.com",
  projectId: "meuappsaude-60832",
  storageBucket: "meuappsaude-60832.appspot.com", // 🔹 corrigido aqui
  messagingSenderId: "600233202561",
  appId: "1:600233202561:web:b624af717ac0402103ce80",
  measurementId: "G-PH9JLXK25Y"
};

// Evita inicialização duplicada
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Exporta Auth e Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);