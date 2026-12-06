import React, { useRef } from "react";
import clsx from "../../utils/clsx";

export interface SegmentedItem {
  id: string;
  label: string;
}

export interface SegmentedControlProps {
  items: SegmentedItem[];
  value: string;
  onChange: (id: string) => void;
  label?: string;
  className?: string;
}

export const SegmentedControl: React.FC<SegmentedControlProps> = ({
  items,
  value,
  onChange,
  label = "Options",
  className = "",
}) => {
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (items.length === 0) {
      return;
    }

    let nextIndex: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % items.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + items.length) % items.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = items.length - 1;
    }

    if (nextIndex === null) {
      return;
    }

    event.preventDefault();
    const next = items[nextIndex];
    itemRefs.current[next.id]?.focus();
    onChange(next.id);
  };

  return (
    <div
      className={clsx("inline-flex gap-1 rounded-xl border border-line bg-inset p-1", className)}
      role="radiogroup"
      aria-label={label}
    >
      {items.map((item, index) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            ref={(element) => {
              itemRefs.current[item.id] = element;
            }}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(item.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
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
};

export default SegmentedControl;
