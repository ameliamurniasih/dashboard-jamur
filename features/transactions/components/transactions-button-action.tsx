"use client";

import { Plus } from "lucide-react";
import { Button } from "~/components/ui/button";
import { useTransactionStore } from "../data/transaction-store";

export default function TransactionsButtonAction() {
  const { setOpen, setCurrentRow } = useTransactionStore();

  return (
    <Button
      onClick={() => {
        setCurrentRow(null);
        setOpen("create");
      }}
    >
      <Plus className="mr-2 h-4 w-4" />
      Tambah Transaksi
    </Button>
  );
}
