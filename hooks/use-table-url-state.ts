import { useCallback, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type {
  ColumnFiltersState,
  OnChangeFn,
  PaginationState,
} from "@tanstack/react-table";

type UseTableUrlStateParams = {
  pagination?: {
    pageKey?: string;
    pageSizeKey?: string;
    defaultPage?: number;
    defaultPageSize?: number;
  };
  globalFilter?: {
    enabled?: boolean;
    key?: string;
    trim?: boolean;
  };
  columnFilters?: Array<
    | {
        columnId: string;
        searchKey: string;
        type?: "string";
        serialize?: (value: unknown) => unknown;
        deserialize?: (value: unknown) => unknown;
      }
    | {
        columnId: string;
        searchKey: string;
        type: "array";
        serialize?: (value: unknown) => unknown;
        deserialize?: (value: unknown) => unknown;
      }
  >;
};

type UseTableUrlStateReturn = {
  globalFilter?: string;
  onGlobalFilterChange?: OnChangeFn<string>;
  columnFilters: ColumnFiltersState;
  onColumnFiltersChange: OnChangeFn<ColumnFiltersState>;
  pagination: PaginationState;
  onPaginationChange: OnChangeFn<PaginationState>;
  ensurePageInRange: (
    pageCount: number,
    opts?: { resetTo?: "first" | "last" },
  ) => void;
};

export function useTableUrlState(
  params: UseTableUrlStateParams,
): UseTableUrlStateReturn {
  const {
    pagination: paginationCfg,
    globalFilter: globalFilterCfg,
    columnFilters: columnFiltersCfg = [],
  } = params;

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const pageKey = paginationCfg?.pageKey ?? "page";
  const pageSizeKey = paginationCfg?.pageSizeKey ?? "pageSize";
  const defaultPage = paginationCfg?.defaultPage ?? 1;
  const defaultPageSize = paginationCfg?.defaultPageSize ?? 10;

  const globalFilterKey = globalFilterCfg?.key ?? "filter";
  const globalFilterEnabled = globalFilterCfg?.enabled ?? true;
  const trimGlobal = globalFilterCfg?.trim ?? true;

  // Helper untuk update URL
  const updateUrl = useCallback(
    (updates: Record<string, unknown>, replace = false) => {
      const params = new URLSearchParams(searchParams.toString());

      Object.entries(updates).forEach(([key, value]) => {
        if (value === undefined || value === null) {
          params.delete(key);
        } else if (Array.isArray(value)) {
          params.set(key, JSON.stringify(value));
        } else {
          params.set(key, String(value));
        }
      });

      const newUrl = `${pathname}?${params.toString()}`;
      if (replace) {
        router.replace(newUrl);
      } else {
        router.push(newUrl);
      }
    },
    [pathname, router, searchParams],
  );

  // Build initial column filters dari URL params
  const initialColumnFilters: ColumnFiltersState = useMemo(() => {
    const collected: ColumnFiltersState = [];

    for (const cfg of columnFiltersCfg) {
      const raw = searchParams.get(cfg.searchKey);
      if (!raw) continue;

      const deserialize = cfg.deserialize ?? ((v: unknown) => v);

      if (cfg.type === "string") {
        const value = deserialize(raw) as string;
        if (typeof value === "string" && value.trim() !== "") {
          collected.push({ id: cfg.columnId, value });
        }
      } else {
        // array type
        try {
          const parsed = JSON.parse(raw);
          const value = deserialize(parsed) as unknown[];
          if (Array.isArray(value) && value.length > 0) {
            collected.push({ id: cfg.columnId, value });
          }
        } catch {
          // ignore invalid JSON
        }
      }
    }
    return collected;
  }, [columnFiltersCfg, searchParams]);

  const [columnFilters, setColumnFilters] =
    useState<ColumnFiltersState>(initialColumnFilters);

  // Pagination state dari URL
  const pagination: PaginationState = useMemo(() => {
    const rawPage = searchParams.get(pageKey);
    const rawPageSize = searchParams.get(pageSizeKey);

    const pageNum = rawPage ? parseInt(rawPage, 10) : defaultPage;
    const pageSizeNum = rawPageSize
      ? parseInt(rawPageSize, 10)
      : defaultPageSize;

    return {
      pageIndex: Math.max(0, pageNum - 1),
      pageSize: pageSizeNum,
    };
  }, [searchParams, pageKey, pageSizeKey, defaultPage, defaultPageSize]);

  const onPaginationChange: OnChangeFn<PaginationState> = useCallback(
    (updater) => {
      const next =
        typeof updater === "function" ? updater(pagination) : updater;
      const nextPage = next.pageIndex + 1;
      const nextPageSize = next.pageSize;

      updateUrl({
        [pageKey]: nextPage <= defaultPage ? undefined : nextPage,
        [pageSizeKey]:
          nextPageSize === defaultPageSize ? undefined : nextPageSize,
      });
    },
    [pagination, pageKey, pageSizeKey, defaultPage, defaultPageSize, updateUrl],
  );

  // Global filter state
  const [globalFilter, setGlobalFilter] = useState<string | undefined>(() => {
    if (!globalFilterEnabled) return undefined;
    const raw = searchParams.get(globalFilterKey);
    return raw ?? "";
  });

  const onGlobalFilterChange: OnChangeFn<string> | undefined = useCallback(
    (updater: string | ((old: string) => string)) => {
      if (!globalFilterEnabled) return;

      const next =
        typeof updater === "function" ? updater(globalFilter ?? "") : updater;
      const value = trimGlobal ? next.trim() : next;
      setGlobalFilter(value);

      updateUrl({
        [pageKey]: undefined,
        [globalFilterKey]: value || undefined,
      });
    },
    [
      globalFilterEnabled,
      globalFilter,
      trimGlobal,
      pageKey,
      globalFilterKey,
      updateUrl,
    ],
  );

  const onColumnFiltersChange: OnChangeFn<ColumnFiltersState> = useCallback(
    (updater) => {
      const next =
        typeof updater === "function" ? updater(columnFilters) : updater;
      setColumnFilters(next);

      const patch: Record<string, unknown> = {};

      for (const cfg of columnFiltersCfg) {
        const found = next.find((f) => f.id === cfg.columnId);
        const serialize = cfg.serialize ?? ((v: unknown) => v);

        if (cfg.type === "string") {
          const value =
            typeof found?.value === "string" ? (found.value as string) : "";
          patch[cfg.searchKey] =
            value.trim() !== "" ? serialize(value) : undefined;
        } else {
          const value = Array.isArray(found?.value)
            ? (found!.value as unknown[])
            : [];
          patch[cfg.searchKey] =
            value.length > 0 ? serialize(value) : undefined;
        }
      }

      updateUrl({
        [pageKey]: undefined,
        ...patch,
      });
    },
    [columnFilters, columnFiltersCfg, pageKey, updateUrl],
  );

  const ensurePageInRange = useCallback(
    (
      pageCount: number,
      opts: { resetTo?: "first" | "last" } = { resetTo: "first" },
    ) => {
      const currentPageStr = searchParams.get(pageKey);
      const pageNum = currentPageStr
        ? parseInt(currentPageStr, 10)
        : defaultPage;

      if (pageCount > 0 && pageNum > pageCount) {
        updateUrl(
          {
            [pageKey]: opts.resetTo === "last" ? pageCount : undefined,
          },
          true, // replace history
        );
      }
    },
    [searchParams, pageKey, defaultPage, updateUrl],
  );

  return {
    globalFilter: globalFilterEnabled ? (globalFilter ?? "") : undefined,
    onGlobalFilterChange: globalFilterEnabled
      ? onGlobalFilterChange
      : undefined,
    columnFilters,
    onColumnFiltersChange,
    pagination,
    onPaginationChange,
    ensurePageInRange,
  };
}
