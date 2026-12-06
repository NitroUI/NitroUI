import React, { useId, useState } from "react";
import clsx from "../../utils/clsx";
import { ChevronDown } from "lucide-react";
import type { AccordionProps } from "./Accordion.types";
import { variants } from "./Accordion.variants";

const Accordion: React.FC<AccordionProps> = ({
  items,
  variant = "primary",
  allowMultiple = false,
  defaultOpenIds = [],
  className = "",
}) => {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds);
  const config = variants[variant];
  const baseId = useId().replace(/:/g, "");

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      if (allowMultiple) {
        return prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id];
      }

      return prev.includes(id) ? [] : [id];
    });
  };

  return (
    <div className={clsx("ui-surface w-full overflow-hidden", className)}>
      {items.map((item, index) => {
        const isOpen = openIds.includes(item.id);
        const triggerId = `accordion-${baseId}-${index}-trigger`;
        const panelId = `accordion-${baseId}-${index}-panel`;

        return (
          <div
            key={item.id}
            className="group/item border-b border-line last:border-b-0 transition-colors duration-150"
            data-state={isOpen ? "open" : "closed"}
          >
            <button
              type="button"
              id={triggerId}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleItem(item.id)}
              className={clsx(
                "flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left ui-interactive ui-focus",
                isOpen ? "bg-overlay/[0.02]" : "hover:bg-overlay/[0.03]",
              )}
            >
              <span
                className={clsx(
                  "min-w-0 truncate text-[13px] font-medium tracking-tight transition-colors duration-150",
                  isOpen ? "text-fg" : "text-fg-soft group-hover/item:text-fg",
                )}
              >
                {item.header}
              </span>

              <span
                aria-hidden="true"
                className={clsx(
                  "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150",
                  isOpen
                    ? config.tile
                    : "border-line bg-inset text-fg-subtle group-hover/item:border-line-strong group-hover/item:text-fg-muted",
                )}
              >
                <ChevronDown
                  className={clsx(
                    "h-3.5 w-3.5 transition-transform duration-200 ease-out",
                    isOpen && "rotate-180",
                  )}
                />
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className={clsx(
                "grid overflow-hidden transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <div className="px-4 pb-4 text-[13px] leading-6 text-fg-muted">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
