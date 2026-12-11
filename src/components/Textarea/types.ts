import type React from "react";

export type TextareaSize = "sm" | "md" | "lg";
export type TextareaVariant = "default" | "filled";
export type TextareaResize = "none" | "vertical" | "horizontal" | "both";

export interface TextareaProps extends Omit<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  "size"
> {
  label?: string;
  description?: string;
  error?: boolean;
  errorMessage?: string;
  size?: TextareaSize;
  variant?: TextareaVariant;
  resize?: TextareaResize;
  showCount?: boolean;
  maxLength?: number;
  className?: string;
  id?: string;
}
