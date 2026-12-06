import React, { useId } from "react";
import clsx from "../../utils/clsx";
import { Check, Minus } from "lucide-react";

type CheckboxSize = "sm" | "md" | "lg";
type CheckboxVariant = "primary" | "success" | "info" | "warning" | "danger";

export interface CheckboxProps {
  checked?: boolean;
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  size?: CheckboxSize;
  variant?: CheckboxVariant;
  className?: string;
  id?: string;
}

const sizeStyles: Record<CheckboxSize, { box: string; label: string; desc: string; icon: string }> =
  {
    sm: { box: "h-4 w-4 rounded-[5px]", label: "text-sm", desc: "text-xs", icon: "h-2.5 w-2.5" },
    md: { box: "h-5 w-5 rounded-md", label: "text-sm", desc: "text-xs", icon: "h-3 w-3" },
    lg: { box: "h-6 w-6 rounded-lg", label: "text-base", desc: "text-sm", icon: "h-3.5 w-3.5" },
  };

const variantStyles: Record<CheckboxVariant, string> = {
  primary: "bg-primary text-primary-fg",
  success: "bg-success text-canvas",
  info: "bg-info text-canvas",
  warning: "bg-warning text-canvas",
  danger: "bg-danger text-canvas",
};

const focusRingStyles: Record<CheckboxVariant, string> = {
  primary: "focus-within:ring-overlay/20",
  success: "focus-within:ring-success/20",
  info: "focus-within:ring-info/20",
  warning: "focus-within:ring-warning/20",
  danger: "focus-within:ring-danger/20",
};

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
