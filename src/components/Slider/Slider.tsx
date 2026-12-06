import React, { useState, useCallback, useId } from "react";
import clsx from "../../utils/clsx";

type SliderVariant = "default" | "success" | "info" | "warning" | "danger";
type SliderSize = "sm" | "md" | "lg";

export interface SliderProps {
  value?: number | [number, number];
  defaultValue?: number | [number, number];
  onChange?: (value: number | [number, number]) => void;
  min?: number;
  max?: number;
  step?: number;
  variant?: SliderVariant;
  size?: SliderSize;
  label?: string;
  showValue?: boolean;
  formatValue?: (value: number) => string;
  disabled?: boolean;
  marks?: boolean | Array<{ value: number; label?: string }>;
  className?: string;
  id?: string;
}

const trackColors: Record<SliderVariant, string> = {
  default: "bg-primary text-primary",
  success: "bg-success text-success",
  info: "bg-info text-info",
  warning: "bg-warning text-warning",
  danger: "bg-danger text-danger",
};

const trackSizes: Record<SliderSize, string> = {
  sm: "h-1",
  md: "h-1.5",
  lg: "h-2",
};

function clamp(val: number, min: number, max: number) {
  return Math.min(Math.max(val, min), max);
}

function snapToStep(val: number, min: number, step: number) {
  return Math.round((val - min) / step) * step + min;
}

export const Slider: React.FC<SliderProps> = ({
  value: controlledValue,
  defaultValue = 0,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  variant = "default",
  size = "md",
  label,
  showValue = true,
  formatValue = (v) => String(v),
  disabled = false,
  marks = false,
  className = "",
  id: propId,
}) => {
  const generatedId = useId();
  const id = propId ?? generatedId;

  const isRange = Array.isArray(controlledValue ?? defaultValue);
  const [internalValue, setInternalValue] = useState<number | [number, number]>(
    controlledValue ?? defaultValue,
  );
  const isControlled = controlledValue !== undefined;
  const current = isControlled ? controlledValue! : internalValue;

  const setValue = useCallback(
    (v: number | [number, number]) => {
      if (!isControlled) {
        setInternalValue(v);
      }

      onChange?.(v);
    },
    [isControlled, onChange],
  );

  const toPercent = (v: number) => ((v - min) / (max - min)) * 100;

  const normMarks: Array<{ value: number; label?: string }> =
    marks === true ? [{ value: min }, { value: max }] : Array.isArray(marks) ? marks : [];

  if (isRange) {
    const [lo, hi] = current as [number, number];
    const loPercent = toPercent(lo);
    const hiPercent = toPercent(hi);

    const handleLo = (e: React.ChangeEvent<HTMLInputElement>) => {
      const v = clamp(snapToStep(Number(e.target.value), min, step), min, hi);
      setValue([v, hi]);
    };

    const handleHi = (e: React.ChangeEvent<HTMLInputElement>) => {
      const v = clamp(snapToStep(Number(e.target.value), min, step), lo, max);
      setValue([lo, v]);
    };

    return (
      <div className={clsx("w-full", className)}>
        {(label || showValue) && (
          <div className="flex items-center justify-between mb-2">
            {label && (
              <label htmlFor={id} className="text-[13px] font-medium text-fg-soft">
                {label}
              </label>
            )}
            {showValue && (
              <span
                aria-hidden="true"
                className="ui-meta rounded-md border border-line bg-inset px-1.5 py-0.5 text-fg-soft"
              >
                {formatValue(lo)} – {formatValue(hi)}
              </span>
            )}
          </div>
        )}
        <div className="relative flex items-center">
          <div className={clsx("absolute w-full bg-overlay/[0.08] rounded-full", trackSizes[size])}>
            <div
              className={clsx("absolute rounded-full", trackColors[variant], trackSizes[size])}
              style={{ left: `${loPercent}%`, width: `${hiPercent - loPercent}%` }}
            />
          </div>
          <input
            type="range"
            id={id}
            min={min}
            max={max}
            step={step}
            value={lo}
            disabled={disabled}
            aria-label={label ? `${label} minimum` : "Minimum value"}
            aria-valuetext={formatValue(lo)}
            onChange={handleLo}
            className={clsx(
              "absolute w-full appearance-none bg-transparent cursor-pointer range-thumb",
              disabled && "opacity-50 cursor-not-allowed",
            )}
            style={{ zIndex: lo > max - (max - min) / 2 ? 5 : 3 }}
          />
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={hi}
            disabled={disabled}
            aria-label={label ? `${label} maximum` : "Maximum value"}
            aria-valuetext={formatValue(hi)}
            onChange={handleHi}
            className={clsx(
              "absolute w-full appearance-none bg-transparent cursor-pointer range-thumb",
              disabled && "opacity-50 cursor-not-allowed",
            )}
            style={{ zIndex: 4 }}
          />
          <div className={clsx("w-full", trackSizes[size])} />
        </div>
        {normMarks.length > 0 && (
          <div className="relative mt-2 w-full">
            {normMarks.map((m) => (
              <div
                key={m.value}
                className="absolute flex flex-col items-center"
                style={{ left: `${toPercent(m.value)}%`, transform: "translateX(-50%)" }}
              >
                <div className="h-1.5 w-px bg-line-strong" />
                {m.label && <span className="mt-1 text-[10px] text-fg-subtle">{m.label}</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  const single = current as number;
  const percent = toPercent(single);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(snapToStep(Number(e.target.value), min, step));
  };

  return (
    <div className={clsx("w-full", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between mb-2">
          {label && (
            <label htmlFor={id} className="text-[13px] font-medium text-fg-soft">
              {label}
            </label>
          )}
          {showValue && (
            <span
              aria-hidden="true"
              className="ui-meta rounded-md border border-line bg-inset px-1.5 py-0.5 text-fg-soft"
            >
              {formatValue(single)}
            </span>
          )}
        </div>
      )}

      <div className="relative flex items-center">
        <div className={clsx("absolute w-full bg-overlay/[0.08] rounded-full", trackSizes[size])}>
          <div
            className={clsx("absolute left-0 rounded-full", trackColors[variant], trackSizes[size])}
            style={{ width: `${percent}%` }}
          />
        </div>
        <input
          type="range"
          id={id}
          min={min}
          max={max}
          step={step}
          value={single}
          disabled={disabled}
          aria-valuetext={formatValue(single)}
          onChange={handleChange}
          className={clsx(
            "relative w-full appearance-none bg-transparent cursor-pointer range-thumb",
            disabled && "opacity-50 cursor-not-allowed",
          )}
        />
      </div>

      {normMarks.length > 0 && (
        <div className="relative mt-2 w-full">
          {normMarks.map((m) => (
            <div
              key={m.value}
              className="absolute flex flex-col items-center"
              style={{ left: `${toPercent(m.value)}%`, transform: "translateX(-50%)" }}
            >
              <div className="h-1.5 w-px bg-line-strong" />
              {m.label && <span className="mt-1 text-[10px] text-fg-subtle">{m.label}</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Slider;
