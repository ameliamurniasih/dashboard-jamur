// transactions-columns.tsx
import { type ColumnDef } from "@tanstack/react-table";
import { cn } from "~/lib/utils";
import { DataTableColumnHeader } from "~/components/data-table";
import { LongText } from "~/components/long-text";
import { DataTableRowActions } from "./data-table-row-actions";
import { formatDate } from "~/lib/format";
import type { FlattenedTransaction } from "../data/schema";

export const transactionsColumns: ColumnDef<FlattenedTransaction>[] = [
  {
    accessorKey: "productName",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Nama Produk" />
    ),
    cell: ({ row }) => (
      <LongText className="max-w-36 ps-3">
        {row.getValue("productName")}
      </LongText>
    ),
    meta: {
      className: cn(
        "drop-shadow-[0_1px_2px_rgb(0_0_0_/_0.1)] dark:drop-shadow-[0_1px_2px_rgb(255_255_255_/_0.1)]",
        "ps-0.5 max-md:sticky start-0 rounded-tl-[inherit] @4xl/content:table-cell @4xl/content:drop-shadow-none",
      ),
    },
    enableHiding: false,
    enableColumnFilter: true,
    // Custom filter function for case-insensitive search
    filterFn: (row, columnId, filterValue) => {
      const productName = String(row.getValue(columnId)).toLowerCase();
      return productName.includes(String(filterValue).toLowerCase());
    },
  },
  {
    accessorKey: "quantity",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Jumlah" />
    ),
    cell: ({ row }) => {
      const quantity = row.getValue("quantity") as number;
      const unit = row.original.productUnit;
      return (
        <div className="flex items-center gap-2">
          <span className="font-medium">{quantity}</span>
          {unit && (
            <span className="text-muted-foreground text-sm">{unit}</span>
          )}
        </div>
      );
    },
    enableSorting: true,
    enableHiding: false,
  },
  {
    accessorKey: "unitPrice",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Harga Satuan" />
    ),
    cell: ({ row }) => {
      const unitPrice = row.getValue("unitPrice") as number;
      return <span>Rp {unitPrice.toLocaleString("id-ID")}</span>;
    },
    enableSorting: true,
    enableHiding: false,
  },
  {
    accessorKey: "totalPrice",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Total Harga" />
    ),
    cell: ({ row }) => {
      const totalPrice = row.getValue("totalPrice") as number;
      return (
        <span className="font-semibold">
          Rp {totalPrice.toLocaleString("id-ID")}
        </span>
      );
    },
    enableSorting: true,
    enableHiding: false,
  },
  // transactions-columns.tsx - bagian date column
  {
    accessorKey: "date",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Tanggal" />
    ),
    cell: ({ row }) => {
      const date = row.getValue("date") as string | Date;
      return <span>{formatDate(date)}</span>;
    },
    enableSorting: true,
    enableHiding: false,

    enableColumnFilter: true,
    // ✅ Custom filter function for date range
    filterFn: (row, columnId, filterValue: [Date, Date] | undefined) => {
      if (!filterValue) {
        return true;
      }

      const [startDate, endDate] = filterValue;
      if (!startDate || !endDate) {
        return true;
      }

      const rowDate = new Date(row.getValue(columnId) as string | Date);

      // Reset time to start of day for accurate comparison
      const rowDateOnly = new Date(
        rowDate.getFullYear(),
        rowDate.getMonth(),
        rowDate.getDate(),
      );
      const start = new Date(
        startDate.getFullYear(),
        startDate.getMonth(),
        startDate.getDate(),
      );
      const end = new Date(
        endDate.getFullYear(),
        endDate.getMonth(),
        endDate.getDate(),
      );

      // Include both start and end dates (inclusive range)
      return rowDateOnly >= start && rowDateOnly <= end;
    },
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Dibuat" />
    ),
    cell: ({ row }) => {
      const date = row.getValue("createdAt") as string | Date;
      return (
        <span className="text-muted-foreground text-sm">
          {formatDate(date)}
        </span>
      );
    },
    enableSorting: true,
    enableHiding: false,
  },
  {
    id: "actions",
    cell: DataTableRowActions,
  },
];
