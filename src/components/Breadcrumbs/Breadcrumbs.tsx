import React from "react";
import { safeHref } from "../../utils/safeHref";
import clsx from "../../utils/clsx";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, separator, className = "" }) => {
  const renderItemContent = (item: BreadcrumbItem, isLast: boolean) => {
    if (item.href && !isLast) {
      return (
        <a
          href={safeHref(item.href)}
          onClick={item.onClick}
          className="hover:text-fg ui-interactive ui-press transition-colors"
        >
          {item.label}
        </a>
      );
    }

    if (item.onClick && !isLast) {
      return (
        <button
          type="button"
          onClick={item.onClick}
          className="hover:text-fg ui-interactive ui-press transition-colors rounded-xl px-1.5 py-0.5"
        >
          {item.label}
        </button>
      );
    }

    return (
      <span className={isLast ? "text-fg" : ""} aria-current={isLast ? "page" : undefined}>
        {item.label}
      </span>
    );
  };

  return (
    <nav aria-label="Breadcrumb" className={clsx("w-full", className)}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-fg-subtle">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-1.5">
              {renderItemContent(item, isLast)}
              {!isLast &&
                (separator ?? (
                  <span aria-hidden="true" className="text-fg-faint">
                    /
                  </span>
                ))}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
