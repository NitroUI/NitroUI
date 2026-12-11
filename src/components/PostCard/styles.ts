import type { Orientation, Size, TextSIze, Variant } from "./types";

export const textSizeVariant: Record<TextSIze, string> = {
  sm: "text-[11px]",
  md: "text-xs",
  lg: "text-[13px]",
};

export const variantStyles: Record<Variant, string> = {
  default: "ui-surface hover:border-line-strong",
  glass: "border border-line-strong bg-surface/95 hover:border-fg-faint",
  gradient:
    "border border-line-strong bg-[linear-gradient(125deg,transparent_18%,rgb(from_var(--nb-primary)_r_g_b/0.12)_48%,rgb(from_var(--nb-primary)_r_g_b/0.03)_58%,transparent_80%),linear-gradient(180deg,var(--nb-elevated)_0%,var(--nb-surface)_48%,var(--nb-canvas)_100%)] shadow-[inset_0_1px_0_rgb(from_var(--nb-primary)_r_g_b/0.22)] hover:border-fg-faint",
  minimal: "border border-transparent bg-transparent hover:bg-overlay/[0.02]",
  outlined: "border border-dashed border-line-strong bg-transparent hover:border-fg-faint",
};

export const sizeStyles: Record<Size, string> = {
  sm: "w-full max-w-sm",
  md: "w-full max-w-md",
  lg: "w-full max-w-lg",
};

export const orientationStyles: Record<Orientation, string> = {
  vertical: "flex flex-col gap-1 p-1.5",
  horizontal: "flex flex-row items-stretch gap-1 p-1.5",
};

export const imageStyles = {
  horizontal: "w-[38%] shrink-0 self-stretch min-h-[148px]",
  vertical: "aspect-[16/10] w-full",
} satisfies Record<Orientation, string>;
