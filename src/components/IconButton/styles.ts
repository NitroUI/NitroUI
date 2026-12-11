import type { Size } from "../../type/common";
import { variantStyles as themeVariants } from "../theme";
import type { IconButtonVariant } from "./types";

export const variantStyles: Record<IconButtonVariant, string> = {
  default: themeVariants.secondary.filled,
  primary: themeVariants.primary.filled,
  danger: themeVariants.danger.filled,
};

export const sizeStyles: Record<Size, string> = {
  sm: "h-8 w-8 rounded-lg [&_svg]:h-4 [&_svg]:w-4",
  md: "h-10 w-10 rounded-xl [&_svg]:h-[18px] [&_svg]:w-[18px]",
  lg: "h-12 w-12 rounded-xl [&_svg]:h-5 [&_svg]:w-5",
};
