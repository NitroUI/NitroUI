import React, { useState, useRef, useEffect, useId, useCallback } from "react";
import clsx from "../../utils/clsx";
import { Check, ChevronDown, Search, X } from "lucide-react";

export interface ComboboxOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
  group?: string;
}

export interface ComboboxProps {
  options: ComboboxOption[];
  value?: string | null;
  onChange?: (value: string | null) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  label?: string;
  disabled?: boolean;
  clearable?: boolean;
  error?: boolean;
  errorMessage?: string;
  emptyMessage?: string;
  className?: string;
  id?: string;
}

export const Combobox: React.FC<ComboboxProps> = ({
  options,
  value,
  onChange,
  placeholder = "Select an option…",
  searchPlaceholder = "Search…",
  label,
  disabled = false,
  clearable = true,
  error = false,
  errorMessage,
  emptyMessage = "No options found.",
  className = "",
  id: propId,
}) => {
  const generatedId = useId();
  const id = propId ?? generatedId;
  const listboxId = `${id}-listbox`;
  const errorId = `${id}-error`;

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const selectedOption = options.find((o) => o.value === value) ?? null;

  const filtered = query
    ? options.filter(
        (o) =>
          o.label.toLowerCase().includes(query.toLowerCase()) ||
          o.description?.toLowerCase().includes(query.toLowerCase()),
      )
    : options;

  const groups = filtered.reduce<Record<string, ComboboxOption[]>>((acc, opt) => {
    const key = opt.group ?? "__ungrouped__";

    if (!acc[key]) {
      acc[key] = [];
    }

    acc[key].push(opt);
    return acc;
  }, {});

  const open = useCallback(() => {
    setIsOpen(true);
    setTimeout(() => searchRef.current?.focus(), 0);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery("");
    triggerRef.current?.focus();
  }, []);

  const handleSelect = (opt: ComboboxOption) => {
    if (opt.disabled) {
      return;
    }

    onChange?.(opt.value === value ? null : opt.value);
    setIsOpen(false);
    setQuery("");
    triggerRef.current?.focus();
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange?.(null);
  };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handler = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setIsOpen(false);
        setQuery("");
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
      }
    };

    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, close]);

  return (
    <div className={clsx("relative w-full", className)} ref={containerRef}>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-[13px] font-medium text-fg-soft">
          {label}
        </label>
      )}

      <div className="relative">
        <button
          ref={triggerRef}
          id={id}
          type="button"
          disabled={disabled}
          onClick={isOpen ? close : open}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-controls={isOpen ? listboxId : undefined}
          aria-invalid={error || undefined}
          aria-describedby={error && errorMessage ? errorId : undefined}
          className={clsx(
            "w-full flex items-center justify-between gap-2",
            "h-10 rounded-xl border px-3 pr-14 text-sm shadow-highlight ui-interactive outline-none",
            error
              ? "border-danger/40 ring-4 ring-danger/10"
              : isOpen
                ? "border-line-strong bg-elevated ring-4 ring-overlay/[0.04]"
                : "border-line hover:border-line-strong",
            "bg-inset text-fg",
            disabled && "opacity-50 cursor-not-allowed",
          )}
        >
          <span className={clsx("truncate", !selectedOption && "text-fg-subtle")}>
            {selectedOption?.label ?? placeholder}
          </span>
        </button>

        <span className="absolute inset-y-0 right-3 flex items-center gap-1">
          {clearable && selectedOption && !disabled && (
            <button
              type="button"
              onClick={handleClear}
              className="rounded p-0.5 text-fg-subtle transition-colors hover:text-fg-muted ui-focus"
              aria-label="Clear selection"
            >
              <X aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
          )}
          <ChevronDown
            aria-hidden="true"
            className={clsx(
              "h-4 w-4 text-fg-subtle transition-transform duration-200",
              isOpen && "rotate-180",
            )}
          />
        </span>
      </div>

      {isOpen && (
        <div
          id={listboxId}
          role="listbox"
          aria-label={label ?? "Options"}
          className={clsx(
            "absolute z-50 mt-1.5 w-full",
            "ui-elevated rounded-xl overflow-hidden animate-fade-up",
          )}
        >
          <div className="p-2 border-b border-line">
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-black/20 border border-line">
              <Search aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-fg-subtle" />
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                aria-controls={listboxId}
                aria-autocomplete="list"
                className="flex-1 bg-transparent text-sm text-fg placeholder:text-fg-subtle outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="text-fg-subtle hover:text-fg-muted ui-focus"
                >
                  <X aria-hidden="true" className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>

          <div className="max-h-60 overflow-y-auto p-1">
            {filtered.length === 0 ? (
              <div role="status" className="px-3 py-6 text-center text-sm text-fg-subtle">
                {emptyMessage}
              </div>
            ) : (
              Object.entries(groups).map(([group, items]) => (
                <div
                  key={group}
                  role="group"
                  aria-label={group === "__ungrouped__" ? undefined : group}
                >
                  {group !== "__ungrouped__" && (
                    <div className="px-2.5 pb-1 pt-2 ui-caption">{group}</div>
                  )}
                  {items.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      role="option"
                      aria-selected={opt.value === value}
                      disabled={opt.disabled}
                      onClick={() => handleSelect(opt)}
                      className={clsx(
                        "w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-sm text-left transition-colors",
                        opt.value === value
                          ? "bg-overlay/[0.06] text-fg"
                          : "text-fg-muted hover:bg-overlay/[0.04] hover:text-fg",
                        opt.disabled && "opacity-40 cursor-not-allowed",
                      )}
                    >
                      <span className="flex flex-col">
                        <span>{opt.label}</span>
                        {opt.description && (
                          <span className={clsx("text-xs mt-0.5", "text-fg-subtle")}>
                            {opt.description}
                          </span>
                        )}
                      </span>
                      {opt.value === value && (
                        <Check aria-hidden="true" className="h-4 w-4 shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {error && errorMessage && (
        <p id={errorId} role="alert" className="mt-1 text-xs text-danger">
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default Combobox;
