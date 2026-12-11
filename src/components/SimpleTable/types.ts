import type React from "react";

export interface SimpleTableColumn<T> {
  key: keyof T;
  header: string;
}

export interface SimpleTableProps<T extends Record<string, React.ReactNode>> {
  columns: SimpleTableColumn<T>[];
  rows: T[];
  emptyMessage?: string;
  className?: string;
}
