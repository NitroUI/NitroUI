import type { CheckboxSize, CheckboxVariant } from "./types";

const sizeStyles: Record<CheckboxSize, { box: string; label: string; desc: string; icon: string }> =
  {
    sm: { box: "h-4 w-4 rounded-[5px]", label: "text-sm", desc: "text-xs", icon: "h-2.5 w-2.5" },
    md: { box: "h-5 w-5 rounded-md", label: "text-sm", desc: "text-xs", icon: "h-3 w-3" },
    lg: { box: "h-6 w-6 rounded-lg", label: "text-base", desc: "text-sm", icon: "h-3.5 w-3.5" },
  };

const variantStyles: Record<CheckboxVariant, string> = {
  primary: "bg-primary text-primary-fg",
  success: "bg-success text-canvas",
  info: "bg-info text-canvas",
  warning: "bg-warning text-canvas",
  danger: "bg-danger text-canvas",
};

const focusRingStyles: Record<CheckboxVariant, string> = {
  primary: "focus-within:ring-overlay/20",
  success: "focus-within:ring-success/20",
  info: "focus-within:ring-info/20",
  warning: "focus-within:ring-warning/20",
  danger: "focus-within:ring-danger/20",
};

export { sizeStyles, focusRingStyles, variantStyles };
