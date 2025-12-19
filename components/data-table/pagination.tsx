import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { type Table } from "@tanstack/react-table";
import { cn, getPageNumbers } from "~/lib/utils";
import { Button } from "~/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";

type DataTablePaginationProps<TData> = {
  table: Table<TData>;
  className?: string;
  serverSide?: {
    currentPage: number;
    totalPages: number;
    pageSize: number;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
  };
};

export function DataTablePagination<TData>({
  table,
  className,
  serverSide,
}: DataTablePaginationProps<TData>) {
  const isServerSide = !!serverSide;

  // Get pagination values based on mode
  const currentPage = isServerSide
    ? serverSide.currentPage
    : table.getState().pagination.pageIndex + 1;

  const totalPages = isServerSide
    ? serverSide.totalPages
    : table.getPageCount();

  const pageSize = isServerSide
    ? serverSide.pageSize
    : table.getState().pagination.pageSize;

  const pageNumbers = getPageNumbers(currentPage, totalPages);

  const canPreviousPage = currentPage > 1;
  const canNextPage = currentPage < totalPages;

  // Page navigation handlers
  const goToFirstPage = () => {
    if (isServerSide) {
      serverSide.onPageChange(1);
    } else {
      table.setPageIndex(0);
    }
  };

  const goToPreviousPage = () => {
    if (isServerSide) {
      serverSide.onPageChange(currentPage - 1);
    } else {
      table.previousPage();
    }
  };

  const goToPage = (page: number) => {
    if (isServerSide) {
      serverSide.onPageChange(page);
    } else {
      table.setPageIndex(page - 1);
    }
  };

  const goToNextPage = () => {
    if (isServerSide) {
      serverSide.onPageChange(currentPage + 1);
    } else {
      table.nextPage();
    }
  };

  const goToLastPage = () => {
    if (isServerSide) {
      serverSide.onPageChange(totalPages);
    } else {
      table.setPageIndex(totalPages - 1);
    }
  };

  const handlePageSizeChange = (value: string) => {
    const newPageSize = Number(value);
    if (isServerSide) {
      serverSide.onPageSizeChange(newPageSize);
    } else {
      table.setPageSize(newPageSize);
    }
  };

  return (
    <div
      className={cn(
        "flex items-center justify-between overflow-clip px-2",
        "max-sm:flex-col-reverse max-sm:gap-4",
        className,
      )}
      style={{ overflowClipMargin: 1 }}
    >
      {/* Left side - Page size selector */}
      <div className="flex items-center gap-2">
        <p className="hidden text-sm font-medium sm:block">Baris per halaman</p>
        <Select value={`${pageSize}`} onValueChange={handlePageSizeChange}>
          <SelectTrigger className="h-8 w-17.5">
            <SelectValue placeholder={pageSize} />
          </SelectTrigger>
          <SelectContent side="top">
            {[10, 20, 30, 40, 50].map((pageSize) => (
              <SelectItem key={pageSize} value={`${pageSize}`}>
                {pageSize}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Right side - Navigation */}
      <div className="flex items-center gap-6">
        {/* Page info - visible on larger screens */}
        <div className="hidden items-center justify-center text-sm font-medium whitespace-nowrap md:flex">
          Halaman {currentPage} dari {totalPages}
        </div>

        {/* Navigation buttons */}
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            className="hidden size-8 p-0 md:flex"
            onClick={goToFirstPage}
            disabled={!canPreviousPage}
          >
            <span className="sr-only">Go to first page</span>
            <ChevronsLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="size-8 p-0"
            onClick={goToPreviousPage}
            disabled={!canPreviousPage}
          >
            <span className="sr-only">Go to previous page</span>
            <ChevronLeft className="h-4 w-4" />
          </Button>

          {/* Page number buttons - hidden on mobile */}
          <div className="hidden items-center space-x-2 sm:flex">
            {pageNumbers.map((pageNumber, index) => (
              <div key={`${pageNumber}-${index}`} className="flex items-center">
                {pageNumber === "..." ? (
                  <span className="text-muted-foreground px-1 text-sm">
                    ...
                  </span>
                ) : (
                  <Button
                    variant={currentPage === pageNumber ? "default" : "outline"}
                    className="h-8 min-w-8 px-2"
                    onClick={() => goToPage(pageNumber as number)}
                  >
                    <span className="sr-only">Go to page {pageNumber}</span>
                    {pageNumber}
                  </Button>
                )}
              </div>
            ))}
          </div>

          {/* Page info - visible only on mobile */}
          <div className="flex items-center justify-center px-2 text-sm font-medium whitespace-nowrap sm:hidden">
            {currentPage} / {totalPages}
          </div>

          <Button
            variant="outline"
            className="size-8 p-0"
            onClick={goToNextPage}
            disabled={!canNextPage}
          >
            <span className="sr-only">Go to next page</span>
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="hidden size-8 p-0 md:flex"
            onClick={goToLastPage}
            disabled={!canNextPage}
          >
            <span className="sr-only">Go to last page</span>
            <ChevronsRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
