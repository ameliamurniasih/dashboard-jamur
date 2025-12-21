"use client";

import { useState } from "react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "~/components/ui/alert-dialog";
import { Button } from "~/components/ui/button";
import { deleteTransaction } from "~/app/actions/transaction-action";
import { toast } from "sonner";
import type { FlattenedTransaction } from "../data/schema";

type TransactionDeleteDialogProps = {
  currentTransaction?: FlattenedTransaction;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function TransactionDeleteDialog({
  currentTransaction,
  open,
  onOpenChange,
}: TransactionDeleteDialogProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!currentTransaction) return;

    setIsDeleting(true);
    try {
      await deleteTransaction(currentTransaction.id);
      toast.success("Transaksi berhasil dihapus.");
      onOpenChange(false);
    } catch (error) {
      console.error("Error deleting transaction:", error);
      toast.error("Gagal menghapus transaksi. Silakan coba lagi.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Hapus Transaksi</AlertDialogTitle>
          <AlertDialogDescription>
            Apakah Anda yakin ingin menghapus transaksi{" "}
            <span className="font-semibold">
              {currentTransaction?.productName}
            </span>{" "}
            sebanyak {currentTransaction?.quantity}? Tindakan ini tidak dapat
            dibatalkan.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isDeleting}
          >
            Batal
          </Button>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting ? "Menghapus..." : "Hapus"}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
