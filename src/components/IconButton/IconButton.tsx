import React from "react";
import clsx from "../../utils/clsx";
import type { IconButtonProps } from "./types";
import { variantStyles, sizeStyles } from "./styles";

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  variant = "default",
  size = "md",
  label,
  className,
  ...props
}) => (
  <button
    type="button"
    aria-label={label}
    title={label}
    className={clsx(
      "inline-flex shrink-0 items-center justify-center ui-interactive ui-press ui-focus disabled:pointer-events-none disabled:opacity-40",
      variantStyles[variant],
      sizeStyles[size],
      className,
    )}
    {...props}
  >
    {icon}
  </button>
);

export default IconButton;
