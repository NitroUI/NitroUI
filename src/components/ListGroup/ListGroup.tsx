import React from "react";
import clsx from "../../utils/clsx";

export interface ListGroupItem {
  id: string;
  label: string;
  description?: string;
}

export interface ListGroupProps {
  items: ListGroupItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  className?: string;
}

export const ListGroup: React.FC<ListGroupProps> = ({
  items,
  activeId,
  onSelect,
  className = "",
}) => (
  <ul className={clsx("ui-surface space-y-0.5 overflow-hidden p-1.5", className)}>
    {items.map((item) => {
      const active = item.id === activeId;
      return (
        <li key={item.id}>
          <button
            type="button"
            onClick={() => onSelect?.(item.id)}
            aria-current={active ? "true" : undefined}
            className={clsx(
              "w-full rounded-xl border px-3.5 py-2.5 text-left ui-interactive ui-focus",
              active ? "ui-active" : "border-transparent hover:bg-overlay/[0.03]",
            )}
          >
            <p className={clsx("text-sm tracking-tight", active ? "text-fg" : "text-fg-soft")}>
              {item.label}
            </p>
            {item.description && (
              <p className="mt-0.5 text-xs text-fg-subtle">{item.description}</p>
            )}
          </button>
        </li>
      );
    })}
  </ul>
);

export default ListGroup;
