import type { Variant } from "../theme";
import type { BorderRadius } from "../../type/common";
import type { NavbarProps } from "./types";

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

export const dockSurfaceStyles: Record<NonNullable<NavbarProps["surface"]>, string> = {
  glass:
    "border border-line-strong bg-elevated/80 backdrop-blur-md shadow-[0_8px_20px_-6px_rgb(0_0_0/calc(var(--nb-shadow)*0.45))]",
  solid: "ui-elevated",
  muted: "border border-line bg-inset",
};

export const barSurfaceStyles: Record<NonNullable<NavbarProps["surface"]>, string> = {
  glass:
    "border border-line bg-surface/80 backdrop-blur-md shadow-[0_4px_16px_-6px_rgb(0_0_0/calc(var(--nb-shadow)*0.3))]",
  solid: "ui-surface",
  muted: "border border-line bg-inset",
};

export const roundedStyles: Record<BorderRadius, string> = {
  none: "rounded-none border-x-0 border-t-0",
  lg: "rounded-lg",
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
  "3xl": "rounded-3xl",
  full: "rounded-full",
};
