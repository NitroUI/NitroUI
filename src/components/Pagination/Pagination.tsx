import React from "react";
import clsx from "../../utils/clsx";
import { Button } from "../Button";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  className = "",
}) => {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav
      aria-label="Pagination"
      className={clsx(
        "inline-flex items-center gap-1 rounded-xl border border-line bg-inset p-1",
        className,
      )}
    >
      <Button
        type="button"
        size="sm"
        variant="text"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        aria-label="Previous page"
      >
        Prev
      </Button>

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => onPageChange(page)}
          aria-label={`Page ${page}`}
          aria-current={page === currentPage ? "page" : undefined}
          className={clsx(
            "flex h-8 min-w-8 items-center justify-center rounded-lg border px-2 text-xs tabular-nums ui-interactive ui-press ui-focus",
            page === currentPage
              ? "ui-active"
              : "border-transparent text-fg-subtle hover:bg-overlay/[0.04] hover:text-fg",
          )}
        >
          {page}
        </button>
      ))}

      <Button
        type="button"
        size="sm"
        variant="text"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        aria-label="Next page"
      >
        Next
      </Button>
    </nav>
  );
};

export default Pagination;
