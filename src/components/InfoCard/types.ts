import type React from "react";

export interface InfoCardProps {
  title?: string;
  description?: string;
  className?: string;
  badgeLabel?: string;
  badgeIcon?: React.ReactNode;
}
