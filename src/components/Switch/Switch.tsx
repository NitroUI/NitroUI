import React, { useId } from "react";
import clsx from "../../utils/clsx";
import { type Variant } from "../theme";
import type { Size } from "../../type/common";

const trackOn: Record<Variant, string> = {
  primary:
    "border-primary/50 bg-primary/30 shadow-[inset_0_1px_2px_rgb(0_0_0/calc(0.3*var(--nb-sk)))]",
  white:
    "border-overlay/30 bg-overlay/[0.18] shadow-[inset_0_1px_2px_rgb(0_0_0/calc(0.35*var(--nb-sk)))]",
  secondary:
    "border-overlay/20 bg-overlay/[0.1] shadow-[inset_0_1px_2px_rgb(0_0_0/calc(0.35*var(--nb-sk)))]",
  success:
    "border-success/40 bg-success/25 shadow-[inset_0_1px_2px_rgb(0_0_0/calc(0.3*var(--nb-sk)))]",
  info: "border-info/40 bg-info/25 shadow-[inset_0_1px_2px_rgb(0_0_0/calc(0.3*var(--nb-sk)))]",
  warning:
    "border-warning/40 bg-warning/25 shadow-[inset_0_1px_2px_rgb(0_0_0/calc(0.3*var(--nb-sk)))]",
  help: "border-help/40 bg-help/25 shadow-[inset_0_1px_2px_rgb(0_0_0/calc(0.3*var(--nb-sk)))]",
  danger:
    "border-danger/40 bg-danger/25 shadow-[inset_0_1px_2px_rgb(0_0_0/calc(0.3*var(--nb-sk)))]",
  text: "border-overlay/20 bg-overlay/[0.1] shadow-[inset_0_1px_2px_rgb(0_0_0/calc(0.35*var(--nb-sk)))]",
};

const knobOn: Record<Variant, string> = {
  primary: "bg-primary-hi",
  white: "bg-fg",
  secondary: "bg-fg-soft",
  success: "bg-success",
  info: "bg-info",
  warning: "bg-warning",
  help: "bg-help",
  danger: "bg-danger",
  text: "bg-fg-soft",
};

const geometry: Record<Size, { w: number; h: number; knob: number; inset: number }> = {
  sm: { w: 34, h: 20, knob: 14, inset: 2 },
  md: { w: 42, h: 24, knob: 18, inset: 2 },
  lg: { w: 52, h: 30, knob: 24, inset: 2 },
};

const STRETCH = 4;

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  size?: Size;
  variant?: Variant;
  label?: string;
  disabled?: boolean;
  className?: string;
  id?: string;
}

const Switch: React.FC<SwitchProps> = ({
  checked,
  onChange,
  size = "md",
  variant = "primary",
  label,
  disabled = false,
  className = "",
  id,
}) => {
  const g = geometry[size];
  const travel = g.w - 2 - g.knob - g.inset * 2;
  const labelId = useId();

  return (
    <label
      className={clsx(
        "inline-flex items-center gap-2.5",
        disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
      )}
    >
      {label && (
        <span
          id={labelId}
          className={clsx(
            "text-[13px] font-medium tracking-tight transition-colors",
            disabled ? "text-fg-subtle" : "text-fg-soft",
          )}
        >
          {label}
        </span>
      )}
      <button
        type="button"
        id={id}
        role="switch"
        aria-checked={checked}
        aria-labelledby={label ? labelId : undefined}
        aria-label={label ? undefined : "Switch"}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        style={
          {
            width: g.w,
            height: g.h,
            "--knob": `${g.knob}px`,
            "--knob-pressed": `${g.knob + STRETCH}px`,
            "--travel": `${travel}px`,
            "--travel-pressed": `${travel - STRETCH}px`,
          } as React.CSSProperties
        }
        className={clsx(
          "group relative inline-flex shrink-0 items-center rounded-full border",
          "transition-[background-color,border-color,box-shadow] duration-300 ease-out ui-focus",
          checked
            ? trackOn[variant]
            : "border-line bg-inset shadow-[inset_0_1px_2px_rgb(0_0_0/calc(0.5*var(--nb-sk)))] hover:border-line-strong",
          disabled ? "cursor-not-allowed" : "cursor-pointer",
          className,
        )}
      >
        <span
          aria-hidden="true"
          style={{ left: g.inset, height: g.knob }}
          className={clsx(
            "absolute top-1/2 -mt-[calc(var(--knob)/2)] rounded-full",
            "w-[var(--knob)]",
            checked ? "translate-x-[var(--travel)]" : "translate-x-0",
            !disabled &&
              (checked
                ? "group-active:w-[var(--knob-pressed)] group-active:translate-x-[var(--travel-pressed)]"
                : "group-active:w-[var(--knob-pressed)]"),
            "transition-[transform,width,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            checked
              ? clsx(
                  knobOn[variant],
                  "shadow-[0_1px_3px_rgb(0_0_0/calc(0.45*var(--nb-sk))),inset_0_1px_0_rgb(255_255_255/0.6),inset_0_-1px_0_rgb(0_0_0/calc(0.12*var(--nb-sk)))]",
                )
              : "bg-fg-subtle shadow-[0_1px_2px_rgb(0_0_0/calc(0.5*var(--nb-sk))),inset_0_1px_0_rgb(255_255_255/0.25)] group-hover:bg-fg-muted",
          )}
        />
      </button>
    </label>
  );
};

export default Switch;
