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
import { Stock, Product } from "@prisma/client";
import { deleteStock } from "~/app/actions/stock-action";
import { toast } from "sonner";

type StockWithProduct = Stock & {
  product: Product;
};

type StockDeleteDialogProps = {
  currentStock?: StockWithProduct;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function StockDeleteDialog({
  currentStock,
  open,
  onOpenChange,
}: StockDeleteDialogProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!currentStock) return;

    setIsDeleting(true);
    try {
      await deleteStock(currentStock.id);
      toast.success("Stok berhasil dihapus.");
      onOpenChange(false);
    } catch (error) {
      console.error("Error deleting stock:", error);
      toast.error("Gagal menghapus stok. Silakan coba lagi.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Hapus Stok</AlertDialogTitle>
          <AlertDialogDescription>
            Apakah Anda yakin ingin menghapus stok{" "}
            <span className="font-semibold">{currentStock?.product.name}</span>{" "}
            sebanyak {currentStock?.quantity}? Tindakan ini tidak dapat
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
