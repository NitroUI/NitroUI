import type { Size } from "../../type/common";
import type { BadgeVariant } from "./Badge.types";

export const variantStyles: Record<BadgeVariant, string> = {
  neutral: "text-fg-soft border-overlay/[0.08] bg-overlay/[0.04]",
  primary: "text-primary-fg border-primary bg-primary",
  success: "text-fg-soft border-success/20 bg-success/[0.08]",
  warning: "text-fg-soft border-warning/20 bg-warning/[0.08]",
  danger: "text-fg-soft border-danger/20 bg-danger/[0.08]",
  info: "text-fg-soft border-info/20 bg-info/[0.08]",
};

export const sizeStyles: Record<Size, string> = {
  sm: "h-5 gap-1.5 px-2 text-[11px] [&_svg]:h-3 [&_svg]:w-3",
  md: "h-6 gap-1.5 px-2.5 text-xs [&_svg]:h-3.5 [&_svg]:w-3.5",
  lg: "h-7 gap-2 px-3 text-[13px] [&_svg]:h-4 [&_svg]:w-4",
};

export const radiusStyles: Record<Size, string> = {
  sm: "rounded-md",
  md: "rounded-md",
  lg: "rounded-lg",
};
