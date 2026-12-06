import React, { createContext, useContext, useId } from "react";
import clsx from "../../utils/clsx";

type RadioSize = "sm" | "md" | "lg";
type RadioVariant = "primary" | "success" | "info" | "warning" | "danger";

interface RadioGroupContextValue {
  name: string;
  value: string;
  onChange: (value: string) => void;
  variant?: RadioVariant;
  size?: RadioSize;
  disabled?: boolean;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export interface RadioGroupProps {
  name: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
  orientation?: "vertical" | "horizontal";
  variant?: RadioVariant;
  size?: RadioSize;
  disabled?: boolean;
  className?: string;
  label?: string;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  name,
  value,
  onChange,
  children,
  orientation = "vertical",
  variant = "primary",
  size = "md",
  disabled = false,
  className = "",
  label,
}) => (
  <RadioGroupContext.Provider value={{ name, value, onChange, variant, size, disabled }}>
    <fieldset className={clsx("space-y-0", className)}>
      {label && <legend className="mb-2.5 ui-caption">{label}</legend>}
      <div
        className={clsx(
          orientation === "horizontal" ? "flex flex-wrap gap-3" : "flex flex-col gap-2",
        )}
      >
        {children}
      </div>
    </fieldset>
  </RadioGroupContext.Provider>
);

export interface RadioProps {
  value: string;
  label?: string;
  description?: string;
  disabled?: boolean;
  size?: RadioSize;
  variant?: RadioVariant;
  className?: string;
  id?: string;
}

const sizeStyles: Record<RadioSize, { circle: string; dot: string; label: string; desc: string }> =
  {
    sm: { circle: "h-4 w-4", dot: "h-1.5 w-1.5", label: "text-sm", desc: "text-xs" },
    md: { circle: "h-5 w-5", dot: "h-2 w-2", label: "text-sm", desc: "text-xs" },
    lg: { circle: "h-6 w-6", dot: "h-2.5 w-2.5", label: "text-base", desc: "text-sm" },
  };

const variantStyles: Record<RadioVariant, string> = {
  primary: "bg-primary text-primary-fg",
  success: "bg-success text-canvas",
  info: "bg-info text-canvas",
  warning: "bg-warning text-canvas",
  danger: "bg-danger text-canvas",
};

const focusRingStyles: Record<RadioVariant, string> = {
  primary: "focus-within:ring-overlay/20",
  success: "focus-within:ring-success/20",
  info: "focus-within:ring-info/20",
  warning: "focus-within:ring-warning/20",
  danger: "focus-within:ring-danger/20",
};

export const Radio: React.FC<RadioProps> = ({
  value,
  label,
  description,
  disabled: propDisabled,
  size: propSize,
  variant: propVariant,
  className = "",
  id: propId,
}) => {
  const ctx = useContext(RadioGroupContext);
  const generatedId = useId();
  const id = propId ?? generatedId;
  const descriptionId = description ? `${id}-description` : undefined;

  const isChecked = ctx ? ctx.value === value : false;
  const name = ctx?.name ?? "";
  const size = propSize ?? ctx?.size ?? "md";
  const variant = propVariant ?? ctx?.variant ?? "primary";
  const disabled = propDisabled ?? ctx?.disabled ?? false;

  const handleChange = () => {
    if (!disabled) {
      ctx?.onChange(value);
    }
  };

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
          "relative flex shrink-0 items-center justify-center rounded-full border transition-colors duration-150",
          "mt-0.5 ring-0 ring-offset-2 ring-offset-canvas focus-within:ring-2",
          sizeStyles[size].circle,
          isChecked
            ? [variantStyles[variant], "border-transparent"]
            : "border-line-strong bg-inset group-hover:border-fg-faint",
          focusRingStyles[variant],
          disabled && "pointer-events-none",
        )}
      >
        <input
          type="radio"
          id={id}
          name={name}
          value={value}
          checked={isChecked}
          disabled={disabled}
          aria-describedby={descriptionId}
          onChange={handleChange}
          className="sr-only"
        />
        {isChecked && <span className={clsx("rounded-full bg-canvas", sizeStyles[size].dot)} />}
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

export default Radio;
