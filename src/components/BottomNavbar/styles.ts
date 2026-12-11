import type { Variant } from "../theme";
import type { BottomNavbarProps } from "./types";

export const accentStyles: Record<Variant, string> = {
  primary: "text-primary",
  white: "text-fg",
  secondary: "text-fg-soft",
  success: "text-success",
  info: "text-info",
  warning: "text-warning",
  help: "text-help",
  danger: "text-danger",
  text: "text-fg",
};

export const surfaceStyles: Record<NonNullable<BottomNavbarProps["surface"]>, string> = {
  glass: "border-line-strong bg-elevated/80 backdrop-blur-md shadow-float",
  solid: "ui-elevated",
  muted: "border-line bg-inset",
};

export const EASE = "cubic-bezier(0.4, 0, 0.2, 1)";
