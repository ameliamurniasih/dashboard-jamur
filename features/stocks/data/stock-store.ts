import { create } from "zustand";
import { Stock, Product } from "@prisma/client";

type StockWithProduct = Stock & {
  product: Product;
};

type DialogType = "create" | "update" | "delete" | null;

type StockStore = {
  open: DialogType;
  currentRow: StockWithProduct | null;
  setOpen: (type: DialogType) => void;
  setCurrentRow: (row: StockWithProduct | null) => void;
};

export const useStockStore = create<StockStore>((set) => ({
  open: null,
  currentRow: null,
  setOpen: (type) => set({ open: type }),
  setCurrentRow: (row) => set({ currentRow: row }),
}));
