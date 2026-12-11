import type React from "react";
import type { Variant } from "../theme";

export interface BottomNavbarItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href?: string;
  disabled?: boolean;
  badge?: number;
}

export interface BottomNavbarProps {
  items: BottomNavbarItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  onItemClick?: (item: BottomNavbarItem) => void;
  variant?: Variant;
  surface?: "glass" | "solid" | "muted";
  fixed?: boolean;
  floating?: boolean;
  safeAreaInset?: boolean;
  showLabels?: boolean;
  className?: string;
  containerClassName?: string;
  itemClassName?: string;
  activeItemClassName?: string;
  iconClassName?: string;
  labelClassName?: string;
  ariaLabel?: string;
}

export interface Rect {
  left: number;
  top: number;
  width: number;
  height: number;
}
