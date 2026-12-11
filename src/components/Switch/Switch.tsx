import React, { useId } from "react";
import clsx from "../../utils/clsx";
import type { SwitchProps } from "./types";
import { geometry, knobOn, trackOn } from "./styles";

const STRETCH = 4;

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
