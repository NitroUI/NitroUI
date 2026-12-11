import type { RadioSize, RadioVariant } from "./types";

export const sizeStyles: Record<
  RadioSize,
  { circle: string; dot: string; label: string; desc: string }
> = {
  sm: { circle: "h-4 w-4", dot: "h-1.5 w-1.5", label: "text-sm", desc: "text-xs" },
  md: { circle: "h-5 w-5", dot: "h-2 w-2", label: "text-sm", desc: "text-xs" },
  lg: { circle: "h-6 w-6", dot: "h-2.5 w-2.5", label: "text-base", desc: "text-sm" },
};

export const variantStyles: Record<RadioVariant, string> = {
  primary: "bg-primary text-primary-fg",
  success: "bg-success text-canvas",
  info: "bg-info text-canvas",
  warning: "bg-warning text-canvas",
  danger: "bg-danger text-canvas",
};

export const focusRingStyles: Record<RadioVariant, string> = {
  primary: "focus-within:ring-overlay/20",
  success: "focus-within:ring-success/20",
  info: "focus-within:ring-info/20",
  warning: "focus-within:ring-warning/20",
  danger: "focus-within:ring-danger/20",
};
