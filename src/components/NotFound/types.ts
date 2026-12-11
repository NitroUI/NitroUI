import type React from "react";

export interface NotFoundLink {
  label: string;
  href?: string;
  description?: string;
  onClick?: () => void;
}

export interface NotFoundProps {
  code?: string;
  title?: string;
  description?: string;
  path?: string;
  showPath?: boolean;
  homeLabel?: string;
  homeHref?: string;
  onHome?: () => void;
  backLabel?: string;
  onBack?: () => void;
  showBack?: boolean;
  links?: NotFoundLink[];
  actions?: React.ReactNode;
  fullScreen?: boolean;
  className?: string;
}
