import { type ColumnDef } from "@tanstack/react-table";
import { cn } from "~/lib/utils";
import { DataTableColumnHeader } from "~/components/data-table";
import { LongText } from "~/components/long-text";
import { Stock, Product } from "@prisma/client";
import { DataTableRowActions } from "./data-table-row-actions";
import { formatDate } from "~/lib/format";

type StockWithProduct = Stock & {
  product: Product;
};

export const stocksColumns: ColumnDef<StockWithProduct>[] = [
  {
    accessorKey: "product.name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Nama Produk" />
    ),
    cell: ({ row }) => (
      <LongText className="max-w-36 ps-3">{row.original.product.name}</LongText>
    ),
    meta: {
      className: cn(
        "drop-shadow-[0_1px_2px_rgb(0_0_0_/_0.1)] dark:drop-shadow-[0_1px_2px_rgb(255_255_255_/_0.1)]",
        "ps-0.5 max-md:sticky start-0 rounded-tl-[inherit] @4xl/content:table-cell @4xl/content:drop-shadow-none",
      ),
    },
    enableHiding: false,
  },
  {
    accessorKey: "quantity",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Jumlah" />
    ),
    cell: ({ row }) => {
      const { quantity, product } = row.original;
      return (
        <div className="flex items-center gap-2">
          <span className="font-medium">{quantity}</span>
          {product.unit && (
            <span className="text-muted-foreground text-sm">
              {product.unit}
            </span>
          )}
        </div>
      );
    },
    enableSorting: true,
  },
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
  },
  {
    accessorKey: "product.price",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Harga Satuan" />
    ),
    cell: ({ row }) => {
      const price = row.original.product.price;
      return <span>Rp {parseInt(price, 10).toLocaleString("id-ID")}</span>;
    },
    enableSorting: false,
  },
  {
    id: "totalValue",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Total Nilai" />
    ),
    cell: ({ row }) => {
      const { quantity, product } = row.original;
      const totalValue = quantity * parseInt(product.price, 10);
      return (
        <span className="font-semibold">
          Rp {totalValue.toLocaleString("id-ID")}
        </span>
      );
    },
    enableSorting: false,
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
  },
  {
    id: "actions",
    cell: DataTableRowActions,
  },
];
