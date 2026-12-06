import React from "react";
import clsx from "../../utils/clsx";
import type { BadgeProps } from "./Badge.types";
import { dotStyles, radiusStyles, sizeStyles, variantStyles } from "./Badge.variants";

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "neutral",
  size = "sm",
  rounded = false,
  dot,
  className = "",
}) => {
  const showDot = dot ?? (variant !== "neutral" && variant !== "primary");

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
      {showDot && (
        <span aria-hidden="true" className={clsx("ui-dot !h-1.5 !w-1.5", dotStyles[variant])} />
      )}
      {children}
    </span>
  );
};

export default Badge;
