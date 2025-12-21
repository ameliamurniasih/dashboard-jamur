"use client";

import { X } from "lucide-react";
import { type Table } from "@tanstack/react-table";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import type { FlattenedTransaction } from "../data/schema";
import { useEffect } from "react";
import { DatePicker } from "~/components/date-picker";
import type { DateRange } from "react-day-picker";

type TransactionsToolbarProps = {
  table: Table<FlattenedTransaction>;
};

export function TransactionsToolbar({ table }: TransactionsToolbarProps) {
  const productNameColumn = table.getColumn("productName");
  const dateColumn = table.getColumn("date");
  const dateRangeValue = dateColumn?.getFilterValue() as
    | [Date, Date]
    | undefined;

  useEffect(() => {}, [productNameColumn, table]);

  const searchValue = (productNameColumn?.getFilterValue() as string) ?? "";

  const isFiltered =
    searchValue.length > 0 ||
    (dateColumn?.getFilterValue() as [Date, Date])?.length > 0;

  const handleSearchChange = (value: string) => {
    productNameColumn?.setFilterValue(value);
  };

  const dateRange: DateRange | undefined = dateRangeValue
    ? {
        from: dateRangeValue[0],
        to: dateRangeValue[1],
      }
    : undefined;

  const handleDateRangeChange = (range: DateRange | undefined) => {
    if (!range || (!range.from && !range.to)) {
      dateColumn?.setFilterValue(undefined);
    } else if (range.from && range.to) {
      dateColumn?.setFilterValue([range.from, range.to]);
    } else if (range.from) {
      // Jika hanya from yang dipilih, set end date ke hari yang sama
      dateColumn?.setFilterValue([range.from, range.from]);
    }
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
        {/* Search by product name */}
        <Input
          placeholder="Cari produk..."
          value={searchValue}
          onChange={(event) => handleSearchChange(event.target.value)}
          className="h-9 w-full sm:w-62.5"
        />

        {/* Date range filter */}
        <DatePicker
          mode="range"
          selected={dateRange}
          onSelect={handleDateRangeChange}
          placeholder="Pilih rentang tanggal"
          className="h-9 w-full sm:w-70"
        />

        {/* Reset button */}
        {isFiltered && (
          <Button
            variant="ghost"
            onClick={() => {
              productNameColumn?.setFilterValue("");
              dateColumn?.setFilterValue(undefined);
            }}
            className="h-9 px-2 lg:px-3"
          >
            Reset
            <X className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
