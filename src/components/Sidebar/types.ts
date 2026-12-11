import type React from "react";
import type { Variant } from "../theme";

export type SidebarSurface = "glass" | "solid" | "muted" | "bordered";

export interface VariantTheme {
  activeItem: string;
  activeChild: string;
  indicator: string;
  iconActive: string;
  badge: string;
}

export interface SidebarSocialLink {
  label: string;
  href: string;
  icon: React.ElementType | React.ReactNode;
  target?: string;
}

export interface NavItemBadgeObject {
  dot?: boolean;
  count?: number;
  variant?: Variant;
}

export type NavItemBadgeProp = string | number | NavItemBadgeObject | null | undefined;

export interface NavItem {
  id: string;
  label: string;
  icon?: React.ElementType | React.ReactNode;
  href?: string;
  target?: React.HTMLAttributeAnchorTarget;
  disabled?: boolean;
  badge?: NavItemBadgeProp;
  children?: NavItem[];
}

export interface NavSection {
  title?: string;
  items: NavItem[];
}

export interface SidebarProps {
  sections: NavSection[];
  variant?: Variant;
  surface?: SidebarSurface;

  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapseChange?: (collapsed: boolean) => void;
  collapsible?: boolean;
  showCollapseButton?: boolean;
  collapseButtonPosition?: "header" | "bottom";

  sticky?: boolean;
  expandedWidthPx?: number;
  collapsedWidthPx?: number;

  activeItemId?: string;
  onItemSelect?: (id: string, item: NavItem) => void;

  logo?: React.ReactNode | ((isCollapsed: boolean) => React.ReactNode);
  headerSlot?: React.ReactNode;
  footer?: React.ReactNode | ((isCollapsed: boolean) => React.ReactNode);
  footerSlot?: React.ReactNode;
  socials?: SidebarSocialLink[];
  onClose?: () => void;

  mobileLayout?: "drawer" | "inline";
  mobileOpen?: boolean;
  defaultMobileOpen?: boolean;
  onMobileOpenChange?: (open: boolean) => void;
  mobileBreakpoint?: "sm" | "md" | "lg" | "xl";
  mobileBar?: boolean;
  mobileBarClassName?: string;
  navHeader?: React.ReactNode;

  showTooltips?: boolean;

  className?: string;
  headerClassName?: string;
  navClassName?: string;
  sectionClassName?: string;
  sectionTitleClassName?: string;
  itemClassName?: string;
  activeItemClassName?: string;
  childItemClassName?: string;
  childActiveItemClassName?: string;
  footerClassName?: string;
}
