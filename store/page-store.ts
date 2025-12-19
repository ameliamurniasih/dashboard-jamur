import { create } from "zustand";

type PageStore = {
  title: string;
  setTitle: (title: string) => void;
};

export const usePageStore = create<PageStore>((set) => ({
  title: "Produk",
  setTitle: (title) => set({ title }),
}));
