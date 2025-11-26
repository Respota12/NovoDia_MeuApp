import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Usuario = { uid: string; email: string; nome?: string } | null;

type UsuarioStore = {
  usuario: Usuario;
  setUsuario: (user: Usuario) => Promise<void>;
  carregarUsuario: () => Promise<void>;
  logout: () => Promise<void>;
};

export const useUsuarioStore = create<UsuarioStore>((set) => ({
  usuario: null,

  setUsuario: async (user) => {
    try {
      if (user) {
        await AsyncStorage.setItem('usuario', JSON.stringify(user));
      } else {
        await AsyncStorage.removeItem('usuario');
      }
      set({ usuario: user });
    } catch (error) {
      console.error("Erro ao salvar usuário:", error);
    }
  },

  carregarUsuario: async () => {
    try {
      const dados = await AsyncStorage.getItem('usuario');
      if (dados) {
        set({ usuario: JSON.parse(dados) });
      }
    } catch (error) {
      console.error("Erro ao carregar usuário:", error);
    }
  },

  logout: async () => {
    try {
      await AsyncStorage.removeItem('usuario');
      set({ usuario: null });
    } catch (error) {
      console.error("Erro ao remover usuário:", error);
    }
  },
}));
