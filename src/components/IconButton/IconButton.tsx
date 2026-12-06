import React from "react";
import clsx from "../../utils/clsx";
import type { Size } from "../../type/common";
import { variantStyles as themeVariants } from "../theme";

type IconButtonVariant = "default" | "primary" | "danger";

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  variant?: IconButtonVariant;
  size?: Size;
  label: string;
}

const variantStyles: Record<IconButtonVariant, string> = {
  default: themeVariants.secondary.filled,
  primary: themeVariants.primary.filled,
  danger: themeVariants.danger.filled,
};

const sizeStyles: Record<Size, string> = {
  sm: "h-8 w-8 rounded-lg [&_svg]:h-4 [&_svg]:w-4",
  md: "h-10 w-10 rounded-xl [&_svg]:h-[18px] [&_svg]:w-[18px]",
  lg: "h-12 w-12 rounded-xl [&_svg]:h-5 [&_svg]:w-5",
};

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
