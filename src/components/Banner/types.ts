import type React from "react";

export type BannerVariant = "info" | "success" | "warning" | "danger";

export interface BannerProps {
  title: string;
  description?: string;
  variant?: BannerVariant;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}
