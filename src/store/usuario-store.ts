import { create } from 'zustand';

type UsuarioStore = {
  usuario: { nome: string; email: string } | null;
  setUsuario: (usuario: { nome: string; email: string } | null) => void;
};

export const useUsuarioStore = create<UsuarioStore>((set) => ({
  usuario: null,
  setUsuario: (usuario) => set(() => ({ usuario })),
}));

