import React from "react";
import clsx from "../../utils/clsx";
import type { SkeletonProps } from "./types";
import { skeletonSizes } from "./styles";

export const Skeleton: React.FC<SkeletonProps> = ({
  variant = "line",
  width,
  height,
  className = "",
}) => {
  const defaultSize = skeletonSizes[variant];

  return (
    <div
      className={clsx(
        "animate-shimmer bg-[linear-gradient(90deg,rgb(from_var(--nb-overlay)_r_g_b/0.05)_0%,rgb(from_var(--nb-overlay)_r_g_b/0.12)_50%,rgb(from_var(--nb-overlay)_r_g_b/0.05)_100%)] bg-[length:200%_100%]",
        defaultSize.shape,
        className,
      )}
      style={{ width: width ?? defaultSize.width, height: height ?? defaultSize.height }}
      aria-hidden="true"
    />
  );
};

export default Skeleton;
