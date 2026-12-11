import { forwardRef } from "react";
import clsx from "../../utils/clsx";
import { Spinner } from "./Icon";
import { variantStyles } from "../theme";
import type { ButtonProps, Variants } from "./types";
import { baseStyles, sizes } from "./styles";

export type { Appearance, ButtonProps, Sizes, Variants } from "./types";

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
    const variants: Variants = variantStyles;

    return (
      <button
        ref={ref}
        className={clsx(
          baseStyles,
          !/(^|\s)(absolute|fixed|sticky)(\s|$)/.test(className ?? "") && "relative",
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
        {loading && <Spinner className="h-4 w-4 opacity-80" />}
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";
