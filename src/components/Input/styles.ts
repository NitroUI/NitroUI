import type { Size } from "../../type/common";
import type { Variant } from "./types";

export const variantStyles: Record<Variant, string> = {
  default: "ui-control ui-interactive",
  outlined: "ui-control ui-interactive bg-transparent shadow-none",
  filled: "ui-control ui-interactive bg-elevated",
};

export const sizeStyles: Record<Size, string> = {
  sm: "h-8 px-3 text-[13px]",
  md: "h-12 px-3.5 text-sm",
  lg: "h-12 px-4 text-[15px]",
};
