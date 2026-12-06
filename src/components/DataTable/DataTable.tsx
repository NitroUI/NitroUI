import React, { useState, useMemo, useCallback } from "react";
import clsx from "../../utils/clsx";
import {
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  ChevronLeft,
  ChevronRight,
  Inbox,
  Search,
  SearchX,
  X,
} from "lucide-react";
import { Checkbox } from "../Checkbox";
import { IconButton } from "../IconButton";
import { Skeleton } from "../Skeleton";

export type DataTableColumnDef<T> = {
  key: keyof T & string;
  header: string;
  sortable?: boolean;
  width?: string;
  align?: "left" | "center" | "right";
  render?: (value: T[keyof T], row: T) => React.ReactNode;
};

type SortDirection = "asc" | "desc" | null;

export interface DataTableProps<T extends Record<string, unknown>> {
  columns: DataTableColumnDef<T>[];
  data: T[];
  rowKey?: keyof T;
  selectable?: boolean;
  selectedRows?: T[];
  onSelectionChange?: (rows: T[]) => void;
  searchable?: boolean;
  searchPlaceholder?: string;
  searchKeys?: (keyof T)[];
  pagination?: boolean;
  pageSize?: number;
  pageSizeOptions?: number[];
  striped?: boolean;
  compact?: boolean;
  className?: string;
  emptyMessage?: string;
  loading?: boolean;
}

export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  rowKey,
  selectable = false,
  selectedRows: controlledSelected,
  onSelectionChange,
  searchable = false,
  searchPlaceholder = "Search…",
  searchKeys,
  pagination = true,
  pageSize: initialPageSize = 10,
  pageSizeOptions = [10, 25, 50],
  striped = true,
  compact = false,
  className = "",
  emptyMessage = "No data to display.",
  loading = false,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<SortDirection>(null);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [internalSelected, setInternalSelected] = useState<T[]>([]);

  const isControlled = controlledSelected !== undefined;
  const selected = isControlled ? controlledSelected! : internalSelected;

  const setSelected = useCallback(
    (rows: T[]) => {
      if (!isControlled) {
        setInternalSelected(rows);
      }

      onSelectionChange?.(rows);
    },
    [isControlled, onSelectionChange],
  );

  const searched = useMemo(() => {
    if (!query) {
      return data;
    }

    const q = query.toLowerCase();
    const keys = searchKeys ?? (columns.map((c) => c.key) as (keyof T)[]);
    return data.filter((row) =>
      keys.some((k) =>
        String(row[k] ?? "")
          .toLowerCase()
          .includes(q),
      ),
    );
  }, [data, query, searchKeys, columns]);

  const sorted = useMemo(() => {
    if (!sortKey || !sortDir) {
      return searched;
    }

    return [...searched].sort((a, b) => {
      const aVal = a[sortKey as keyof T];
      const bVal = b[sortKey as keyof T];
      const cmp =
        typeof aVal === "number" && typeof bVal === "number"
          ? aVal - bVal
          : String(aVal ?? "").localeCompare(String(bVal ?? ""));
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [searched, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const paginated = pagination ? sorted.slice((page - 1) * pageSize, page * pageSize) : sorted;

  const handleSort = (key: string) => {
    if (sortKey !== key) {
      setSortKey(key);
      setSortDir("asc");
    } else if (sortDir === "asc") {
      setSortDir("desc");
    } else {
      setSortKey(null);
      setSortDir(null);
    }

    setPage(1);
  };

  const handleSearch = (q: string) => {
    setQuery(q);
    setPage(1);
  };

  const rowId = (row: T): string => (rowKey ? String(row[rowKey]) : JSON.stringify(row));

  const isSelected = (row: T) => selected.some((r) => rowId(r) === rowId(row));

  const allPageSelected = paginated.length > 0 && paginated.every((row) => isSelected(row));
  const somePageSelected = paginated.some((row) => isSelected(row));

  const toggleRow = (row: T) => {
    const next = isSelected(row)
      ? selected.filter((r) => rowId(r) !== rowId(row))
      : [...selected, row];
    setSelected(next);
  };

  const toggleAll = () => {
    const pageIds = new Set(paginated.map(rowId));

    if (allPageSelected) {
      setSelected(selected.filter((row) => !pageIds.has(rowId(row))));
      return;
    }

    const rowsFromOtherPages = selected.filter((row) => !pageIds.has(rowId(row)));
    setSelected([...rowsFromOtherPages, ...paginated]);
  };

  const SortIcon = ({ col }: { col: DataTableColumnDef<T> }) => {
    if (!col.sortable) {
      return null;
    }

    if (sortKey !== col.key) {
      return <ChevronsUpDown className="h-3.5 w-3.5 text-fg-faint" aria-hidden="true" />;
    }

    if (sortDir === "asc") {
      return <ChevronUp className="h-3.5 w-3.5 text-fg-soft" aria-hidden="true" />;
    }

    return <ChevronDown className="h-3.5 w-3.5 text-fg-soft" aria-hidden="true" />;
  };

  return (
    <div className={clsx("flex w-full flex-col gap-3", className)}>
      {(searchable || (selectable && selected.length > 0)) && (
        <div className="flex flex-wrap items-center gap-2">
          {searchable && (
            <div className="relative w-full max-w-xs flex-1">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-subtle"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                className="ui-control ui-interactive h-9 w-full pl-9 pr-9 text-sm"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => handleSearch("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-fg-subtle ui-interactive ui-focus hover:bg-overlay/[0.06] hover:text-fg"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          )}
          {selectable && selected.length > 0 && (
            <span className="ui-meta" aria-live="polite">
              {selected.length} selected
            </span>
          )}
        </div>
      )}

      <div className="ui-surface w-full min-w-0 overflow-hidden">
        <div className="overflow-x-auto [contain:inline-size]" aria-busy={loading || undefined}>
          <table aria-label="Data table" className="w-full min-w-[640px] border-collapse text-sm">
            <thead className="bg-inset">
              <tr className="border-b border-line">
                {selectable && (
                  <th scope="col" className="w-10 px-3 py-2.5">
                    <Checkbox
                      size="sm"
                      checked={allPageSelected}
                      indeterminate={somePageSelected && !allPageSelected}
                      onChange={toggleAll}
                    />
                  </th>
                )}
                {columns.map((col) => {
                  const sortedColumn = sortKey === col.key;

                  return (
                    <th
                      key={col.key}
                      scope="col"
                      style={{ width: col.width }}
                      aria-sort={
                        col.sortable
                          ? sortedColumn
                            ? sortDir === "asc"
                              ? "ascending"
                              : "descending"
                            : "none"
                          : undefined
                      }
                      className={clsx(
                        "select-none px-4 text-left text-[11px] font-medium tracking-wide text-fg-subtle",
                        compact ? "py-2" : "py-2.5",
                        col.align === "center" && "text-center",
                        col.align === "right" && "text-right",
                      )}
                    >
                      {col.sortable ? (
                        <button
                          type="button"
                          onClick={() => handleSort(col.key)}
                          className="inline-flex items-center gap-1.5 rounded-md ui-interactive ui-focus hover:text-fg-soft"
                        >
                          {col.header}
                          <SortIcon col={col} />
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-1.5">{col.header}</span>
                      )}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: pageSize }).map((_, i) => (
                  <tr key={i} className="border-t border-line">
                    {selectable && (
                      <td className="px-3 py-3">
                        <Skeleton variant="block" width={14} height={14} className="rounded-md" />
                      </td>
                    )}
                    {columns.map((col) => (
                      <td key={col.key} className={clsx("px-4", compact ? "py-2" : "py-3")}>
                        <Skeleton height={12} width={`${55 + ((i + col.key.length) % 3) * 15}%`} />
                      </td>
                    ))}
                  </tr>
                ))
              ) : paginated.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length + (selectable ? 1 : 0)}
                    className="border-t border-line px-4 py-12 text-center"
                  >
                    <div className="flex flex-col items-center gap-2 text-fg-muted">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-inset text-fg-subtle">
                        {query ? (
                          <SearchX className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Inbox className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                      <span className="text-[13px]">{emptyMessage}</span>
                    </div>
                  </td>
                </tr>
              ) : (
                paginated.map((row, i) => (
                  <tr
                    key={rowId(row)}
                    onClick={selectable ? () => toggleRow(row) : undefined}
                    className={clsx(
                      "border-t border-line transition-colors duration-150",
                      selectable && "cursor-pointer",
                      isSelected(row)
                        ? "bg-primary/[0.06] text-fg hover:bg-primary/[0.08]"
                        : clsx(
                            striped && i % 2 === 1 && "bg-overlay/[0.015]",
                            "hover:bg-overlay/[0.03]",
                          ),
                    )}
                  >
                    {selectable && (
                      <td className="px-3" onClick={(e) => e.stopPropagation()}>
                        <Checkbox
                          size="sm"
                          checked={isSelected(row)}
                          onChange={() => toggleRow(row)}
                        />
                      </td>
                    )}
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className={clsx(
                          "px-4",
                          compact ? "py-2" : "py-3",
                          isSelected(row) ? "text-fg" : "text-fg-soft",
                          col.align === "center" && "text-center",
                          col.align === "right" && "text-right",
                        )}
                      >
                        {col.render
                          ? col.render(row[col.key as keyof T], row)
                          : String(row[col.key as keyof T] ?? "")}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {pagination && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 text-xs text-fg-muted">
            <div className="flex items-center gap-2">
              <span className="ui-caption">Rows per page</span>
              <select
                aria-label="Rows per page"
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPage(1);
                }}
                className="ui-control ui-interactive h-8 px-2 text-xs"
              >
                {pageSizeOptions.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="ui-meta mr-1" aria-live="polite">
                {sorted.length === 0
                  ? "0"
                  : `${(page - 1) * pageSize + 1}–${Math.min(page * pageSize, sorted.length)}`}{" "}
                of {sorted.length}
              </span>
              <IconButton
                size="sm"
                icon={<ChevronLeft className="h-3.5 w-3.5" />}
                label="Previous page"
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
              />
              <IconButton
                size="sm"
                icon={<ChevronRight className="h-3.5 w-3.5" />}
                label="Next page"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default DataTable;
