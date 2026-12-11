import type { TextareaResize, TextareaSize, TextareaVariant } from "./types";

export const variantStyles: Record<TextareaVariant, string> = {
  default: "ui-control",
  filled: "ui-control bg-elevated",
};

export const sizeStyles: Record<TextareaSize, string> = {
  sm: "px-3 py-2 text-sm",
  md: "px-4 py-2.5 text-sm",
  lg: "px-4 py-3 text-base",
};

export const resizeStyles: Record<TextareaResize, string> = {
  none: "resize-none",
  vertical: "resize-y",
  horizontal: "resize-x",
  both: "resize",
};
