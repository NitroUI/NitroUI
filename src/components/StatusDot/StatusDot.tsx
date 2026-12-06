import React from "react";
import clsx from "../../utils/clsx";

type StatusDotVariant = "online" | "offline" | "away" | "busy";

export interface StatusDotProps {
  variant?: StatusDotVariant;
  label?: string;
  className?: string;
}

const variantStyles: Record<StatusDotVariant, string> = {
  online: "text-success",
  offline: "text-fg-faint",
  away: "text-warning",
  busy: "text-danger",
};

export const StatusDot: React.FC<StatusDotProps> = ({
  variant = "online",
  label,
  className = "",
}) => (
  <span className={clsx("inline-flex items-center gap-2", className)}>
    <span className={clsx("ui-dot", variantStyles[variant])} aria-hidden="true" />
    {label && <span className="text-sm text-fg-soft">{label}</span>}
  </span>
);

export default StatusDot;
