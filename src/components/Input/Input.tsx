import React, { useId, useState } from "react";
import { Eye, EyeOff, Search, X } from "lucide-react";
import type { Size } from "../../type/common";

type Variant = "default" | "outlined" | "filled";

export interface InputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "size" | "value" | "onChange" | "placeholder"
> {
  type?: "text" | "password" | "search" | "email" | "number";
  variant?: Variant;
  size?: Size;
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  error?: boolean;
  errorMessage?: string;
  className?: string;
  id?: string;
  clearable?: boolean;
}

const variantStyles: Record<Variant, string> = {
  default: "ui-control ui-interactive",
  outlined: "ui-control ui-interactive bg-transparent shadow-none",
  filled: "ui-control ui-interactive bg-elevated",
};

const sizeStyles: Record<Size, string> = {
  sm: "h-8 px-3 text-[13px]",
  md: "h-12 px-3.5 text-sm",
  lg: "h-12 px-4 text-[15px]",
};

const Input: React.FC<InputProps> = ({
  type = "text",
  variant = "default",
  size = "md",
  label,
  placeholder,
  value = "",
  onChange,
  disabled = false,
  error = false,
  errorMessage,
  className = "",
  id: propId,
  clearable = false,
  ...rest
}) => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const generatedId = useId();
  const id = propId ?? generatedId;
  const errorId = `${id}-error`;

  const isPassword = type === "password";
  const isSearch = type === "search";
  let resolvedInputType = type;

  if (isPassword) {
    resolvedInputType = showPassword ? "text" : "password";
  }

  const handleClear = () => {
    if (onChange) {
      onChange({ target: { value: "" } } as React.ChangeEvent<HTMLInputElement>);
    }
  };

  return (
    <div className="flex flex-col w-full">
      {label && (
        <label htmlFor={id} className="mb-1.5 text-[13px] font-medium text-fg-soft">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {isSearch && (
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 h-4 w-4 text-fg-subtle"
          />
        )}

        <input
          type={resolvedInputType}
          id={id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={error || undefined}
          aria-describedby={error && errorMessage ? errorId : undefined}
          className={`w-full appearance-none ${variantStyles[variant]} ${sizeStyles[size]} ${
            error ? "!border-danger/40 focus:!ring-danger/10" : ""
          } ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${
            isSearch ? "pl-9" : ""
          } ${(isPassword && value) || (clearable && value && !isPassword) ? "pr-10" : ""} ${className}`}
          {...rest}
        />

        {isPassword && value && (
          <button
            type="button"
            onClick={() => setShowPassword((shown) => !shown)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute right-1 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md text-fg-subtle hover:text-fg ui-interactive ui-focus"
          >
            {showPassword ? (
              <EyeOff aria-hidden="true" className="h-4 w-4" />
            ) : (
              <Eye aria-hidden="true" className="h-4 w-4" />
            )}
          </button>
        )}

        {clearable && value && !isPassword && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear input"
            className="absolute right-1 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md text-fg-subtle hover:bg-overlay/10 hover:text-fg ui-interactive ui-focus"
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        )}
      </div>

      {error && errorMessage && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-danger">
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default Input;
