import React, { useState, useRef, useEffect, useId } from "react";
import clsx from "../../utils/clsx";
import { ChevronLeft, ChevronRight, Calendar, X } from "lucide-react";

export type DatePickerMode = "single" | "range";

export interface DatePickerProps {
  value?: Date | null | [Date | null, Date | null];
  onChange?: (value: Date | null | [Date | null, Date | null]) => void;
  mode?: DatePickerMode;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  minDate?: Date;
  maxDate?: Date;
  error?: boolean;
  errorMessage?: string;
  clearable?: boolean;
  className?: string;
  id?: string;
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isBetween(d: Date, start: Date, end: Date) {
  return d > start && d < end;
}

function formatDate(d: Date) {
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfWeek(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

export const DatePicker: React.FC<DatePickerProps> = ({
  value,
  onChange,
  mode = "single",
  label,
  placeholder = mode === "range" ? "Select date range…" : "Select a date…",
  disabled = false,
  minDate,
  maxDate,
  error = false,
  errorMessage,
  clearable = true,
  className = "",
  id: propId,
}) => {
  const generatedId = useId();
  const id = propId ?? generatedId;
  const calendarId = `${id}-calendar`;
  const errorId = `${id}-error`;

  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const [rangeAnchor, setRangeAnchor] = useState<Date | null>(null);
  const [hoverDate, setHoverDate] = useState<Date | null>(null);

  const isSingle = mode === "single";
  const single = isSingle ? (value as Date | null | undefined) : null;
  const range = !isSingle ? (value as [Date | null, Date | null] | undefined) : null;

  const displayText = isSingle
    ? single
      ? formatDate(single)
      : ""
    : range && (range[0] || range[1])
      ? [range[0] && formatDate(range[0]), range[1] && formatDate(range[1])]
          .filter(Boolean)
          .join(" → ")
      : "";

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handler = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setIsOpen(false);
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
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen]);

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const isOutOfRange = (d: Date) => {
    if (minDate && d < minDate) {
      return true;
    }

    if (maxDate && d > maxDate) {
      return true;
    }

    return false;
  };

  const handleDayClick = (day: Date) => {
    if (isOutOfRange(day)) {
      return;
    }

    if (isSingle) {
      onChange?.(day);
      setIsOpen(false);
    } else {
      if (!rangeAnchor) {
        setRangeAnchor(day);
        onChange?.([day, null]);
      } else {
        const [start, end] = day >= rangeAnchor ? [rangeAnchor, day] : [day, rangeAnchor];
        onChange?.([start, end]);
        setRangeAnchor(null);
        setIsOpen(false);
      }
    }
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange?.(isSingle ? null : [null, null]);
    setRangeAnchor(null);
  };

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDow = getFirstDayOfWeek(viewYear, viewMonth);
  const cells: (Date | null)[] = [
    ...Array(firstDow).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(viewYear, viewMonth, i + 1)),
  ];

  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  const getDayState = (day: Date) => {
    const out = isOutOfRange(day);

    if (isSingle) {
      return {
        selected: !!(single && sameDay(day, single)),
        inRange: false,
        isStart: false,
        isEnd: false,
        out,
      };
    }

    const [s, e] = range ?? [null, null];
    const effectiveEnd =
      rangeAnchor && hoverDate && !e ? (hoverDate >= rangeAnchor ? hoverDate : rangeAnchor) : e;
    const effectiveStart =
      rangeAnchor && hoverDate && !e ? (hoverDate >= rangeAnchor ? rangeAnchor : hoverDate) : s;

    const isStart = !!(effectiveStart && sameDay(day, effectiveStart));
    const isEnd = !!(effectiveEnd && sameDay(day, effectiveEnd));
    const inRange = !!(
      effectiveStart &&
      effectiveEnd &&
      isBetween(day, effectiveStart, effectiveEnd)
    );
    const selected = isStart || isEnd;
    return { selected, inRange, isStart, isEnd, out };
  };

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
          onClick={() => setIsOpen((o) => !o)}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          aria-controls={isOpen ? calendarId : undefined}
          aria-invalid={error || undefined}
          aria-describedby={error && errorMessage ? errorId : undefined}
          className={clsx(
            "h-10 w-full flex items-center justify-between gap-2 rounded-xl border px-3 pr-14 text-sm shadow-highlight ui-interactive outline-none",
            error
              ? "border-danger/40 ring-4 ring-danger/10"
              : isOpen
                ? "border-line-strong bg-elevated ring-4 ring-overlay/[0.04]"
                : "border-line hover:border-line-strong",
            "bg-inset text-left",
            disabled && "opacity-50 cursor-not-allowed",
          )}
        >
          <span className="flex items-center gap-2">
            <Calendar aria-hidden="true" className="h-4 w-4 shrink-0 text-fg-subtle" />
            <span className={clsx("truncate", !displayText && "text-fg-subtle")}>
              {displayText || placeholder}
            </span>
          </span>
        </button>
        {clearable && displayText && !disabled && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 shrink-0 text-fg-subtle transition-colors hover:text-fg-muted ui-focus"
            aria-label="Clear date"
          >
            <X aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {isOpen && (
        <div
          id={calendarId}
          role="dialog"
          aria-label={isSingle ? "Choose a date" : "Choose a date range"}
          className={clsx("ui-elevated absolute z-50 mt-1.5 w-72 animate-fade-up p-3")}
        >
          <div className="flex items-center justify-between mb-3">
            <button
              type="button"
              onClick={prevMonth}
              aria-label="Previous month"
              className="rounded-lg p-1.5 text-fg-subtle hover:bg-overlay/[0.06] hover:text-fg transition-colors ui-focus"
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            <span aria-live="polite" className="text-sm font-medium text-fg">
              {MONTHS[viewMonth]} {viewYear}
            </span>
            <button
              type="button"
              onClick={nextMonth}
              aria-label="Next month"
              className="rounded-lg p-1.5 text-fg-subtle hover:bg-overlay/[0.06] hover:text-fg transition-colors ui-focus"
            >
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-7 mb-1" aria-hidden="true">
            {DAYS.map((d) => (
              <div key={d} className="text-center text-[10px] text-fg-subtle py-1">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-y-0.5">
            {cells.map((day, i) => {
              if (!day) {
                return <div key={i} />;
              }

              const isToday = sameDay(day, today);
              const { selected, inRange, isStart, isEnd, out } = getDayState(day);

              return (
                <button
                  key={i}
                  type="button"
                  disabled={out}
                  onClick={() => handleDayClick(day)}
                  onMouseEnter={() => rangeAnchor && setHoverDate(day)}
                  onMouseLeave={() => setHoverDate(null)}
                  aria-label={day.toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                  aria-pressed={selected}
                  aria-current={isToday ? "date" : undefined}
                  className={clsx(
                    "relative h-8 w-full text-xs tabular-nums transition-colors focus:outline-none",
                    inRange && !selected && "bg-overlay/[0.06]",
                    isStart && !isEnd && "rounded-l-full",
                    isEnd && !isStart && "rounded-r-full",
                    selected
                      ? "rounded-lg z-10 text-primary-fg [&>span]:bg-primary"
                      : isToday && !inRange
                        ? "text-fg"
                        : out
                          ? "text-fg-faint cursor-not-allowed"
                          : "text-fg-muted hover:text-fg [&>span]:hover:bg-overlay/[0.06]",
                  )}
                >
                  <span
                    className={clsx(
                      "flex h-7 w-7 items-center justify-center mx-auto rounded-lg transition-colors",
                      isToday && !selected && "ring-1 ring-inset ring-overlay/25",
                    )}
                  >
                    {day.getDate()}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-3 border-t border-line pt-2.5">
            <button
              type="button"
              onClick={() => {
                const t = new Date();

                if (isSingle) {
                  onChange?.(t);
                  setIsOpen(false);
                } else {
                  onChange?.([t, t]);
                  setRangeAnchor(null);
                  setIsOpen(false);
                }
              }}
              className="w-full rounded-lg py-1.5 text-xs text-fg-muted hover:bg-overlay/[0.04] hover:text-fg transition-colors"
            >
              Today
            </button>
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

export default DatePicker;
