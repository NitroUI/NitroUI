import React, { createContext, useContext, useId } from "react";
import clsx from "../../utils/clsx";
import type { RadioGroupContextValue, RadioGroupProps, RadioProps } from "./types";
import { focusRingStyles, sizeStyles, variantStyles } from "./styles";

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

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
