import type React from "react";

export type PopoverPlacement =
  | "top"
  | "top-start"
  | "top-end"
  | "bottom"
  | "bottom-start"
  | "bottom-end"
  | "left"
  | "left-start"
  | "left-end"
  | "right"
  | "right-start"
  | "right-end";

export type PopoverTrigger = "click" | "hover";

export interface PopoverContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  triggerRef: React.RefObject<HTMLElement | null>;
  contentRef: React.RefObject<HTMLDivElement | null>;
  contentId: string;
  ariaLabel?: string;
  placement?: PopoverPlacement;
}

export interface PopoverProps {
  children: React.ReactNode;
  placement?: PopoverPlacement;
  trigger?: PopoverTrigger;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  offset?: number;
  ariaLabel?: string;
  className?: string;
}

export interface PopoverTriggerProps {
  children: React.ReactElement;
  asChild?: boolean;
}

export interface PopoverContentProps {
  children: React.ReactNode;
  placement?: PopoverPlacement;
  offset?: number;
  className?: string;
  arrow?: boolean;
}
