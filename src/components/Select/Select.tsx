import React, { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import clsx from "../../utils/clsx";
import { Check, ChevronsUpDown } from "lucide-react";
import { useFloatingPanel } from "../../utils/useFloatingPanel";
import { type Variant } from "../theme";

type SelectOption = {
  id: string;
  label: string;
  icon?: React.ElementType;
};

const accentText: Record<Variant, string> = {
  primary: "text-primary",
  white: "text-fg",
  secondary: "text-fg-soft",
  success: "text-success",
  info: "text-info",
  warning: "text-warning",
  help: "text-help",
  danger: "text-danger",
  text: "text-fg-soft",
};

type Placement = "top" | "bottom";

interface SelectProps {
  options: SelectOption[];
  variant?: Variant;
  defaultOptionId?: string;
  className?: string;
  placement?: Placement;
  onOptionSelect?: (id: string) => void;
}

const Select: React.FC<SelectProps> = ({
  options,
  variant = "primary",
  defaultOptionId = options[0]?.id,
  className = "",
  placement = "bottom",
  onOptionSelect,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOptionId, setSelectedOptionId] = useState(defaultOptionId);
  const listboxId = useId();
  const { triggerRef, panelRef, style } = useFloatingPanel<HTMLButtonElement>({
    open: isOpen,
    placement,
    gutter: 6,
  });

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;

      if (!triggerRef.current?.contains(target) && !panelRef.current?.contains(target)) {
        setIsOpen(false);
      }
    };

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, panelRef, triggerRef]);

  const handleOptionClick = (id: string) => {
    setSelectedOptionId(id);
    setIsOpen(false);
    onOptionSelect?.(id);
  };

  const selectedOption = options.find((option) => option.id === selectedOptionId);
  const SelectedIcon = selectedOption?.icon;

  return (
    <div className={clsx("relative h-fit w-full max-w-xs self-start", className)}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? listboxId : undefined}
        className={clsx(
          "ui-control flex h-10 w-full items-center justify-between gap-2 rounded-md px-3 text-left text-sm ui-interactive",
          isOpen && "border-line-strong bg-elevated ring-4 ring-overlay/[0.04]",
        )}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span
          className={clsx("flex min-w-0 items-center gap-2", !selectedOption && "text-fg-subtle")}
        >
          {SelectedIcon && (
            <SelectedIcon className={clsx("h-4 w-4 shrink-0", accentText[variant])} />
          )}
          <span className="truncate">
            {selectedOption ? selectedOption.label : "Select an option"}
          </span>
        </span>
        <ChevronsUpDown className="h-4 w-4 shrink-0 text-fg-subtle" />
      </button>

      {isOpen &&
        style &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={panelRef}
            id={listboxId}
            role="listbox"
            style={style}
            className={clsx(
              "ui-elevated flex flex-col gap-1 overflow-auto rounded-md p-1",
              placement === "top"
                ? "origin-bottom animate-fade-down"
                : "origin-top animate-fade-up",
            )}
          >
            {options.map((option) => {
              const selected = selectedOptionId === option.id;
              const Icon = option.icon;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  className={clsx(
                    "flex w-full items-center gap-2 rounded px-2.5 py-2 text-left text-sm ui-interactive",
                    selected
                      ? "bg-overlay/[0.06] text-fg"
                      : "text-fg-muted hover:bg-overlay/[0.04] hover:text-fg",
                  )}
                  onClick={() => handleOptionClick(option.id)}
                >
                  {Icon && <Icon className="h-4 w-4 shrink-0 text-fg-subtle" />}
                  <span className="flex-1 truncate">{option.label}</span>
                  {selected && <Check className={clsx("h-4 w-4 shrink-0", accentText[variant])} />}
                </button>
              );
            })}
          </div>,
          document.body,
        )}
    </div>
  );
};

export default Select;
