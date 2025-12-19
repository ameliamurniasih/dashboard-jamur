"use client";

import { useProductStore } from "../data/products-store";
import { ProductsActionDialog } from "./products-action-dialog";
import { ProductDeleteDialog } from "./products-delete-dialog";

export function ProductsDialogs() {
  const { open, setOpen, currentRow, setCurrentRow } = useProductStore();
  return (
    <>
      <ProductsActionDialog
        key="product-create"
        open={open === "create"}
        onOpenChange={(isOpen) => {
          if (!isOpen) {
            setOpen(null);
          }
        }}
      />

      {currentRow && (
        <>
          <ProductsActionDialog
            key={`product-update-${currentRow.id}`}
            open={open === "update"}
            onOpenChange={(isOpen) => {
              if (!isOpen) {
                setOpen(null);
                setTimeout(() => {
                  setCurrentRow(null);
                }, 500);
              }
            }}
            currentProduct={currentRow}
          />

          <ProductDeleteDialog
            key={`product-delete-${currentRow.id}`}
            open={open === "delete"}
            onOpenChange={() => {
              setOpen("delete");
              setTimeout(() => {
                setCurrentRow(null);
              }, 500);
            }}
            currentRow={currentRow}
          />
        </>
      )}
    </>
  );
}
