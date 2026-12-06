import React from "react";
import clsx from "../../utils/clsx";
import type { AvatarProps } from "./Avatar.types";
import { shapeStyles, sizeStyles } from "./Avatar.variants";
import { getInitials } from "../../utils/avatar/getInitials";

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = "Avatar",
  name,
  size = "md",
  shape = "rounded",
  className = "",
}) => {
  const initials = getInitials(name);

  return (
    <div
      className={clsx(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-elevated border border-line-strong font-medium text-fg-soft",
        sizeStyles[size],
        shapeStyles[shape],
        className,
      )}
      aria-label={name ?? alt}
    >
      {src ? (
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
};

export default Avatar;
