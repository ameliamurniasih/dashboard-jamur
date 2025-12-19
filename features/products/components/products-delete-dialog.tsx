"use client";

import { Product } from "@prisma/client";
import { useTransition } from "react";
import { toast } from "sonner";
import { deleteProduct } from "~/app/actions/product-action";
import { ConfirmDialog } from "~/components/confirm-dialog";

type ProductDeleteDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentRow: Product;
};

export const ProductDeleteDialog = ({
  currentRow,
  onOpenChange,
  open,
}: ProductDeleteDialogProps) => {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(async () => {
      await deleteProduct(currentRow.id);
      toast.success("Produk berhasil dihapus");
      onOpenChange(false);
    });
  };

  return (
    <ConfirmDialog
      open={open}
      destructive
      onOpenChange={onOpenChange}
      handleConfirm={handleDelete}
      className="max-w-md"
      disabled={isPending}
      cancelBtnText="Batal"
      title={`Hapus produk "${currentRow.name}"?`}
      desc={
        <>
          Anda akan menghapus produk <strong>{currentRow.name}</strong>.
          <br />
          Tindakan ini bersifat permanen dan tidak dapat dibatalkan.
        </>
      }
      confirmText={isPending ? "Menghapus..." : "Hapus Produk"}
    />
  );
};
