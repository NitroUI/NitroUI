import React, { useId } from "react";
import clsx from "../../utils/clsx";
import type { TextareaProps } from "./types";
import { resizeStyles, sizeStyles, variantStyles } from "./styles";

export const Textarea: React.FC<TextareaProps> = ({
  label,
  description,
  error = false,
  errorMessage,
  size = "md",
  variant = "default",
  resize = "vertical",
  showCount = false,
  maxLength,
  className = "",
  id: propId,
  value,
  ...rest
}) => {
  const generatedId = useId();
  const id = propId ?? generatedId;
  const charCount = typeof value === "string" ? value.length : 0;
  const descriptionId = description ? `${id}-description` : undefined;
  const errorId = `${id}-error`;
  const countId = `${id}-count`;
  const describedBy =
    [descriptionId, error && errorMessage ? errorId : undefined, showCount ? countId : undefined]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className="flex flex-col w-full gap-1">
      {label && (
        <label htmlFor={id} className="text-[13px] font-medium text-fg-soft">
          {label}
        </label>
      )}
      {description && (
        <p id={descriptionId} className="text-xs text-fg-subtle">
          {description}
        </p>
      )}

      <div className="relative">
        <textarea
          id={id}
          value={value}
          maxLength={maxLength}
          aria-invalid={error || undefined}
          aria-describedby={describedBy}
          className={clsx(
            "w-full outline-none ui-interactive",
            variantStyles[variant],
            sizeStyles[size],
            resizeStyles[resize],
            error && "!border-danger/40 !ring-4 !ring-danger/10",
            className,
          )}
          {...rest}
        />
        {showCount && (
          <span
            id={countId}
            aria-live="polite"
            className={clsx(
              "ui-meta absolute bottom-2.5 right-3",
              maxLength && charCount >= maxLength ? "text-danger" : "text-fg-subtle",
            )}
          >
            {charCount}
            {maxLength ? `/${maxLength}` : ""}
          </span>
        )}
      </div>

      {error && errorMessage && (
        <p id={errorId} role="alert" className="text-xs text-danger">
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default Textarea;
