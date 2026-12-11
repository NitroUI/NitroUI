import type { Size } from "../../type/common";
import type { Variant } from "./types";

export const variantStyles: Record<Variant, string> = {
  default: "ui-surface",
  glass: "border-line-strong bg-surface/95",
  gradient:
    "border-line-strong bg-[linear-gradient(125deg,transparent_18%,rgb(from_var(--nb-primary)_r_g_b/0.12)_48%,rgb(from_var(--nb-primary)_r_g_b/0.03)_58%,transparent_80%),linear-gradient(180deg,var(--nb-elevated)_0%,var(--nb-surface)_48%,var(--nb-canvas)_100%)] shadow-[inset_0_1px_0_rgb(from_var(--nb-primary)_r_g_b/0.22)]",
  minimal: "border-transparent bg-transparent hover:bg-overlay/[0.02]",
  outlined: "border-line-strong border-dashed bg-transparent",
};

export const bodyPadding: Record<Size, string> = {
  sm: "p-3",
  md: "p-4",
  lg: "p-5",
};
