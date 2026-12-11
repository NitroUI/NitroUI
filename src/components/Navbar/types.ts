import type React from "react";
import type { Variant } from "../theme";
import type { BorderRadius } from "../../type/common";

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon?: React.ElementType | React.ReactNode;
}

export interface NavbarProps {
  variant?: Variant;
  surface?: "glass" | "solid" | "muted";
  rounded?: BorderRadius;
  floating?: boolean;
  sticky?: boolean;
  centerItems?: boolean;
  items?: NavItem[];
  activeItemId?: string;
  onItemClick?: (item: NavItem) => void;
  logo?: React.ReactNode;
  startSlot?: React.ReactNode;
  endSlot?: React.ReactNode;
  search?: boolean;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
  searchShortcut?: string[] | false;
  showMobileToggle?: boolean;
  containerClassName?: string;
  itemClassName?: string;
  activeItemClassName?: string;
  mobileMenuClassName?: string;
  mobileItemClassName?: string;
  searchClassName?: string;
  userMenu?: React.ReactNode;
  ariaLabel?: string;
  className?: string;
}
