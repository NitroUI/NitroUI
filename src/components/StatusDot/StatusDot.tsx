import React from "react";
import clsx from "../../utils/clsx";
import type { StatusDotProps } from "./types";
import { variantStyles } from "./styles";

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
