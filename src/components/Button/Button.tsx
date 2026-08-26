import React, { forwardRef } from "react";
import clsx from "clsx";
import { Spinner } from "./Icon";
import { variantStyles, type Variant } from "../theme";
import type { Size } from "../../type/common";

export type Appearance = "filled" | "outlined";

type Variants = {
  [key in Variant]: {
    [key in Appearance]: string;
  };
};

type Sizes = {
  [key in Size]: string;
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  appearance?: Appearance;
  loading?: boolean;
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "primary",
      size = "md",
      appearance = "filled",
      loading = false,
      fullWidth = false,
      className,
      disabled,
      type,
      ...props
    },
    ref,
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center gap-2 rounded-xl font-medium tracking-tight ui-interactive ui-focus-ring ui-press disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none";

    const variants: Variants = variantStyles;

    const sizes: Sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-4 py-2 text-sm",
      lg: "px-5 py-2.5 text-base",
    };

    return (
      <button
        ref={ref}
        className={clsx(
          baseStyles,
          variants[variant][appearance],
          sizes[size],
          {
            "w-full": fullWidth,
          },
          className,
        )}
        type={type ?? "button"}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <Spinner />}
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";
