import React from "react";
import clsx from "../../utils/clsx";
import type { BadgeProps } from "./Badge.types";
import { radiusStyles, sizeStyles, variantStyles } from "./Badge.variants";

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "neutral",
  size = "sm",
  rounded = false,
  className = "",
}) => {
  return (
    <span
      className={clsx(
        "inline-flex shrink-0 items-center whitespace-nowrap border font-medium leading-none tracking-tight",
        variantStyles[variant],
        sizeStyles[size],
        rounded ? "rounded-full" : radiusStyles[size],
        className,
      )}
    >
      {children}
    </span>
  );
};

export default Badge;
