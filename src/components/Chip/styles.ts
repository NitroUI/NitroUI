import type { ChipVariant } from "./types";

export const variantStyles: Record<ChipVariant, string> = {
  filled: "ui-active",
  outlined: "bg-transparent text-fg-soft border border-line-strong hover:border-fg-faint",
};
