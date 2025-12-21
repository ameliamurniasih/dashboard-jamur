import { create } from "zustand";
import type { FlattenedTransaction } from "./schema";

type DialogType = "create" | "update" | "delete" | null;

type TransactionStore = {
  open: DialogType;
  currentRow: FlattenedTransaction | null;
  setOpen: (type: DialogType) => void;
  setCurrentRow: (row: FlattenedTransaction | null) => void;
};

export const useTransactionStore = create<TransactionStore>((set) => ({
  open: null,
  currentRow: null,
  setOpen: (type) => set({ open: type }),
  setCurrentRow: (row) => set({ currentRow: row }),
}));
