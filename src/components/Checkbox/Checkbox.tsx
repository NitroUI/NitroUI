import React, { useId } from "react";
import clsx from "../../utils/clsx";
import { Check, Minus } from "lucide-react";
import type { CheckboxProps } from "./types";
import { focusRingStyles, sizeStyles } from "./styles";
import { variantStyles } from "../theme";

export const Checkbox: React.FC<CheckboxProps> = ({
  checked = false,
  indeterminate = false,
  onChange,
  label,
  description,
  disabled = false,
  size = "md",
  variant = "primary",
  className = "",
  id: propId,
}) => {
  const generatedId = useId();
  const id = propId ?? generatedId;
  const isChecked = indeterminate ? true : checked;
  const descriptionId = description ? `${id}-description` : undefined;

  return (
    <label
      htmlFor={id}
      className={clsx(
        "group inline-flex items-start gap-2.5 cursor-pointer select-none",
        disabled && "opacity-50 cursor-not-allowed",
        className,
      )}
    >
      <span
        className={clsx(
          "relative flex shrink-0 items-center justify-center border transition-colors duration-150",
          "mt-0.5 ring-0 ring-offset-2 ring-offset-canvas focus-within:ring-2",
          sizeStyles[size].box,
          isChecked
            ? [variantStyles[variant], "border-transparent"]
            : "border-line-strong bg-inset group-hover:border-fg-faint",
          focusRingStyles[variant],
          disabled && "pointer-events-none",
        )}
      >
        <input
          type="checkbox"
          id={id}
          checked={isChecked}
          disabled={disabled}
          aria-describedby={descriptionId}
          onChange={(e) => onChange?.(e.target.checked)}
          className="sr-only"
          ref={(el) => {
            if (el) {
              el.indeterminate = indeterminate;
            }
          }}
        />
        {indeterminate ? (
          <Minus aria-hidden="true" className={clsx("stroke-[3]", sizeStyles[size].icon)} />
        ) : checked ? (
          <Check aria-hidden="true" className={clsx("stroke-[3]", sizeStyles[size].icon)} />
        ) : null}
      </span>

      {(label || description) && (
        <span className="flex flex-col">
          {label && (
            <span className={clsx("text-fg-soft leading-tight", sizeStyles[size].label)}>
              {label}
            </span>
          )}
          {description && (
            <span
              id={descriptionId}
              className={clsx("text-fg-subtle mt-0.5", sizeStyles[size].desc)}
            >
              {description}
            </span>
          )}
        </span>
      )}
    </label>
  );
};

export default Checkbox;
