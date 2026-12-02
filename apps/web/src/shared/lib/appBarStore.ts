import { create } from 'zustand';

type AppBarStore = {
  title: string | null;
  setTitle: (title: string | null) => void;
};

export const useAppBarStore = create<AppBarStore>(set => ({
  title: null,
  setTitle: title => set({ title }),
}));
