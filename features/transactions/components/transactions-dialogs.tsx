"use client";

import { useTransactionStore } from "../data/transaction-store";
import { TransactionsActionDialog } from "./transactions-action-dialog";
import { TransactionDeleteDialog } from "./transactions-delete-dialog";

export function TransactionsDialogs() {
  const { open, currentRow, setOpen, setCurrentRow } = useTransactionStore();

  return (
    <>
      <TransactionsActionDialog
        key={"transaction-add"}
        open={open === "create"}
        onOpenChange={(isOpen) => {
          if (!isOpen) {
            setOpen(null);
          }
        }}
      />
      {currentRow && (
        <>
          <TransactionsActionDialog
            key={`transaction-edit-${currentRow.id}`}
            open={open === "update"}
            onOpenChange={() => {
              setOpen("update");
              setTimeout(() => {
                setCurrentRow(null);
              }, 500);
            }}
            currentTransaction={currentRow}
          />
          <TransactionDeleteDialog
            key={`transaction-delete-${currentRow.id}`}
            open={open === "delete"}
            onOpenChange={() => {
              setOpen("delete");
              setTimeout(() => {
                setCurrentRow(null);
              }, 500);
            }}
            currentTransaction={currentRow}
          />
        </>
      )}
    </>
  );
}
