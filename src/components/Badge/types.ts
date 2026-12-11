import type React from "react";
import type { Size } from "../../type/common";

export type BadgeVariant = "neutral" | "primary" | "success" | "warning" | "danger" | "info";

export interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: Size;
  rounded?: boolean;
  className?: string;
}
