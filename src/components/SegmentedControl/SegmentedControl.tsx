import React from "react";
import clsx from "../../utils/clsx";

export interface SegmentedItem {
  id: string;
  label: string;
}

export interface SegmentedControlProps {
  items: SegmentedItem[];
  value: string;
  onChange: (id: string) => void;
  className?: string;
}

export const SegmentedControl: React.FC<SegmentedControlProps> = ({
  items,
  value,
  onChange,
  className = "",
}) => (
  <div
    className={clsx("inline-flex gap-1 rounded-xl border border-line bg-inset p-1", className)}
    role="tablist"
  >
    {items.map((item) => {
      const active = item.id === value;
      return (
        <button
          key={item.id}
          type="button"
          role="tab"
          aria-selected={active}
          onClick={() => onChange(item.id)}
          className={clsx(
            "rounded-lg border px-3 py-1.5 text-[13px] ui-interactive ui-focus",
            active ? "ui-active" : "border-transparent text-fg-subtle hover:text-fg-soft",
          )}
        >
          {item.label}
        </button>
      );
    })}
  </div>
);

export default SegmentedControl;
