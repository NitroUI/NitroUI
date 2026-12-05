import type { Variant } from "../theme";

export interface VariantConfig {
  tile: string;
}

export const variants: Record<Variant, VariantConfig> = {
  primary: {
    tile: "border-primary/25 bg-primary/[0.10] text-primary",
  },
  white: {
    tile: "border-line-strong bg-overlay/[0.05] text-fg",
  },
  secondary: {
    tile: "border-line-strong bg-overlay/[0.05] text-fg-soft",
  },
  success: {
    tile: "border-success/25 bg-success/[0.10] text-success",
  },
  info: {
    tile: "border-info/25 bg-info/[0.10] text-info",
  },
  warning: {
    tile: "border-warning/25 bg-warning/[0.10] text-warning",
  },
  help: {
    tile: "border-help/25 bg-help/[0.10] text-help",
  },
  danger: {
    tile: "border-danger/25 bg-danger/[0.10] text-danger",
  },
  text: {
    tile: "border-line bg-transparent text-fg-muted",
  },
};
