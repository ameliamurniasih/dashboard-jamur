"use client";

import { useStockStore } from "../data/stock-store";
import { StocksActionDialog } from "./stocks-action-dialog";
import { StockDeleteDialog } from "./stocks-delete-dialog";

export function StocksDialogs() {
  const { open, setOpen, currentRow, setCurrentRow } = useStockStore();
  return (
    <>
      <StocksActionDialog
        key="stock-create"
        open={open === "create"}
        onOpenChange={(isOpen) => {
          if (!isOpen) {
            setOpen(null);
          }
        }}
      />

      {currentRow && (
        <>
          <StocksActionDialog
            key={`stock-update-${currentRow.id}`}
            open={open === "update"}
            onOpenChange={(isOpen) => {
              if (!isOpen) {
                setOpen(null);
                setTimeout(() => {
                  setCurrentRow(null);
                }, 500);
              }
            }}
            currentStock={currentRow}
          />

          <StockDeleteDialog
            key={`stock-delete-${currentRow.id}`}
            open={open === "delete"}
            onOpenChange={() => {
              setOpen("delete");
              setTimeout(() => {
                setCurrentRow(null);
              }, 500);
            }}
            currentStock={currentRow}
          />
        </>
      )}
    </>
  );
}
