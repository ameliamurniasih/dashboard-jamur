import { create } from "zustand";
import { Product } from "@prisma/client";

export type ProductsDialogType = "create" | "update" | "delete" | null;

type ProductState = {
  open: ProductsDialogType;
  currentRow: Product | null;

  // actions
  setOpen: (type: ProductsDialogType) => void;
  setCurrentRow: (product: Product | null) => void;
  reset: () => void;
};

export const useProductStore = create<ProductState>((set) => ({
  open: null,
  currentRow: null,

  setOpen: (type) => set({ open: type }),
  setCurrentRow: (product) => set({ currentRow: product }),
  reset: () => set({ open: null, currentRow: null }),
}));
