import React from "react";
import clsx from "clsx";
import type { Size } from "../../type/common";

type IconButtonVariant = "default" | "primary" | "danger";

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  variant?: IconButtonVariant;
  size?: Size;
  label: string;
}

const variantStyles: Record<IconButtonVariant, string> = {
  default: "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50",
  primary: "bg-slate-900 text-white border border-slate-900 hover:bg-slate-800",
  danger: "bg-rose-600 text-white border border-rose-700 hover:bg-rose-500",
};

const sizeStyles: Record<Size, string> = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-12 w-12",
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
      "inline-flex items-center justify-center rounded-full ui-interactive ui-focus-ring ui-press",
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
