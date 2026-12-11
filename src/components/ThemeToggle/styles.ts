import { Moon, Sun, Zap } from "lucide-react";
import type React from "react";
import type { Size } from "../../type/common";
import type { Theme } from "./useTheme";

export const themeIcons: Partial<Record<Theme, React.ElementType>> = {
  dark: Moon,
  white: Sun,
  nitro: Zap,
};

export const sizeStyles: Record<Size, { item: string; icon: string }> = {
  sm: { item: "h-7 px-2 text-xs", icon: "h-3.5 w-3.5" },
  md: { item: "h-8 px-2.5 text-[13px]", icon: "h-4 w-4" },
  lg: { item: "h-10 px-3 text-sm", icon: "h-[18px] w-[18px]" },
};
