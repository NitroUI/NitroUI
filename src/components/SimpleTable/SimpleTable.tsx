import React from "react";
import clsx from "../../utils/clsx";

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

export const SimpleTable = <T extends Record<string, React.ReactNode>>({
  columns,
  rows,
  emptyMessage = "No data to display.",
  className = "",
}: SimpleTableProps<T>) => (
  <div className={clsx("ui-surface min-w-0 overflow-x-auto [contain:inline-size]", className)}>
    <table className="w-full min-w-[560px] border-collapse text-left text-sm">
      <thead className="bg-inset">
        <tr>
          {columns.map((column) => (
            <th
              key={String(column.key)}
              scope="col"
              className="px-4 py-2.5 text-[11px] font-medium tracking-wide text-fg-subtle"
            >
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 ? (
          <tr>
            <td
              colSpan={columns.length}
              className="border-t border-line px-4 py-12 text-center text-[13px] text-fg-muted"
            >
              {emptyMessage}
            </td>
          </tr>
        ) : (
          rows.map((row, index) => (
            <tr
              key={index}
              className="border-t border-line text-fg-soft transition-colors duration-150 hover:bg-overlay/[0.03]"
            >
              {columns.map((column) => (
                <td key={String(column.key)} className="px-4 py-3 align-middle">
                  {row[column.key]}
                </td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
);

export default SimpleTable;
