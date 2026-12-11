import type React from "react";

export type DataTableColumnDef<T> = {
  key: keyof T & string;
  header: string;
  sortable?: boolean;
  width?: string;
  align?: "left" | "center" | "right";
  render?: (value: T[keyof T], row: T) => React.ReactNode;
};

export type SortDirection = "asc" | "desc" | null;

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
