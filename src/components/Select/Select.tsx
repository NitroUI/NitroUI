import React, { useCallback, useEffect, useId, useRef, useState } from "react";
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
  ariaLabel?: string;
  onOptionSelect?: (id: string) => void;
}

const Select: React.FC<SelectProps> = ({
  options,
  variant = "primary",
  defaultOptionId = options[0]?.id,
  className = "",
  placement = "bottom",
  ariaLabel,
  onOptionSelect,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOptionId, setSelectedOptionId] = useState(defaultOptionId);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const listboxId = useId();
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const typeaheadRef = useRef("");
  const typeaheadTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { triggerRef, panelRef, style } = useFloatingPanel<HTMLButtonElement>({
    open: isOpen,
    placement,
    gutter: 6,
  });

  const closeAndFocusTrigger = useCallback(() => {
    setIsOpen(false);
    triggerRef.current?.focus();
  }, [triggerRef]);

  const selectOptionAtIndex = (index: number) => {
    const option = options[index];

    if (!option || option.id === selectedOptionId) {
      return;
    }

    setSelectedOptionId(option.id);
    onOptionSelect?.(option.id);
  };

  const openListbox = useCallback(
    (index?: number) => {
      const selectedIndex = options.findIndex((option) => option.id === selectedOptionId);
      setFocusedIndex(index ?? (selectedIndex >= 0 ? selectedIndex : 0));
      setIsOpen(true);
    },
    [options, selectedOptionId],
  );

  const focusMatchingOption = (key: string) => {
    if (options.length === 0) {
      return;
    }

    const keyValue = key.toLocaleLowerCase();
    const repeatedKeys = typeaheadRef.current
      .split("")
      .every((character) => character === keyValue);
    const query =
      typeaheadRef.current && !repeatedKeys ? `${typeaheadRef.current}${keyValue}` : keyValue;
    typeaheadRef.current = query;

    if (typeaheadTimerRef.current) {
      clearTimeout(typeaheadTimerRef.current);
    }

    typeaheadTimerRef.current = setTimeout(() => {
      typeaheadRef.current = "";
      typeaheadTimerRef.current = null;
    }, 700);

    const selectedIndex = options.findIndex((option) => option.id === selectedOptionId);
    const startIndex = isOpen
      ? (focusedIndex + 1) % options.length
      : selectedIndex >= 0
        ? selectedIndex
        : 0;
    const orderedOptions = options.slice(startIndex).concat(options.slice(0, startIndex));
    const match = orderedOptions.findIndex((option) =>
      option.label.toLocaleLowerCase().startsWith(query),
    );

    if (match >= 0) {
      const nextIndex = (startIndex + match) % options.length;
      setFocusedIndex(nextIndex);
      setIsOpen(true);
      selectOptionAtIndex(nextIndex);
    }
  };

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

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) {
        event.preventDefault();
        closeAndFocusTrigger();
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, panelRef, triggerRef, closeAndFocusTrigger]);

  useEffect(() => {
    return () => {
      if (typeaheadTimerRef.current) {
        clearTimeout(typeaheadTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isOpen && style) {
      optionRefs.current[focusedIndex]?.focus();
    }
  }, [isOpen, focusedIndex, style]);

  const handleOptionClick = (id: string, index: number) => {
    const selectionChanged = selectedOptionId !== id;
    setSelectedOptionId(id);
    setFocusedIndex(index);
    setIsOpen(false);
    triggerRef.current?.focus();

    if (selectionChanged) {
      onOptionSelect?.(id);
    }
  };

  const handleOptionKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    activeIndex: number,
  ) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeAndFocusTrigger();
      return;
    }

    if (event.key === "Tab") {
      setIsOpen(false);
      return;
    }

    let nextIndex = activeIndex;

    if (event.key === "ArrowDown") {
      nextIndex = options.length ? (activeIndex + 1) % options.length : 0;
    } else if (event.key === "ArrowUp") {
      nextIndex = options.length ? (activeIndex - 1 + options.length) % options.length : 0;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = options.length - 1;
    } else if (event.key === "Enter" || event.key === " ") {
      const option = options[activeIndex];

      if (option) {
        event.preventDefault();
        handleOptionClick(option.id, activeIndex);
      }

      return;
    } else if (event.key.length === 1 && !event.altKey && !event.ctrlKey && !event.metaKey) {
      event.preventDefault();
      focusMatchingOption(event.key);
      return;
    } else {
      return;
    }

    event.preventDefault();
    setFocusedIndex(nextIndex);
    selectOptionAtIndex(nextIndex);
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
        aria-label={ariaLabel}
        className={clsx(
          "ui-control flex h-10 w-full items-center justify-between gap-2 rounded-md px-3 text-left text-sm ui-interactive",
          isOpen && "border-line-strong bg-elevated ring-4 ring-overlay/[0.04]",
        )}
        onClick={() => {
          if (isOpen) {
            setIsOpen(false);
          } else {
            openListbox();
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            openListbox();
          } else if (event.key === "Home") {
            event.preventDefault();
            openListbox(0);
          } else if (event.key === "End") {
            event.preventDefault();
            openListbox(options.length - 1);
          } else if (event.key.length === 1 && !event.altKey && !event.ctrlKey && !event.metaKey) {
            event.preventDefault();
            focusMatchingOption(event.key);
          }
        }}
      >
        <span
          className={clsx("flex min-w-0 items-center gap-2", !selectedOption && "text-fg-subtle")}
        >
          {SelectedIcon && (
            <SelectedIcon
              aria-hidden="true"
              className={clsx("h-4 w-4 shrink-0", accentText[variant])}
            />
          )}
          <span className="truncate">
            {selectedOption ? selectedOption.label : "Select an option"}
          </span>
        </span>
        <ChevronsUpDown aria-hidden="true" className="h-4 w-4 shrink-0 text-fg-subtle" />
      </button>

      {isOpen &&
        style &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={panelRef}
            id={listboxId}
            role="listbox"
            aria-label={ariaLabel ?? "Options"}
            tabIndex={-1}
            style={style}
            className={clsx(
              "ui-elevated flex flex-col gap-1 overflow-auto rounded-md p-1",
              placement === "top"
                ? "origin-bottom animate-fade-down"
                : "origin-top animate-fade-up",
            )}
          >
            {options.map((option, index) => {
              const selected = selectedOptionId === option.id;
              const Icon = option.icon;
              return (
                <button
                  key={option.id}
                  ref={(element) => {
                    optionRefs.current[index] = element;
                  }}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  tabIndex={index === focusedIndex ? 0 : -1}
                  onKeyDown={(event) => handleOptionKeyDown(event, index)}
                  className={clsx(
                    "flex w-full items-center gap-2 rounded px-2.5 py-2 text-left text-sm ui-interactive",
                    selected
                      ? "bg-overlay/[0.06] text-fg"
                      : "text-fg-muted hover:bg-overlay/[0.04] hover:text-fg",
                  )}
                  onClick={() => handleOptionClick(option.id, index)}
                >
                  {Icon && <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-fg-subtle" />}
                  <span className="flex-1 truncate">{option.label}</span>
                  {selected && (
                    <Check
                      aria-hidden="true"
                      className={clsx("h-4 w-4 shrink-0", accentText[variant])}
                    />
                  )}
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
