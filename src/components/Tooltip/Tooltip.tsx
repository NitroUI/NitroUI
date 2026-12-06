import React from "react";
import clsx from "../../utils/clsx";

type TooltipPosition = "top" | "bottom" | "left" | "right";

export interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  position?: TooltipPosition;
  className?: string;
}

const positionStyles: Record<TooltipPosition, string> = {
  top: "bottom-full left-1/2 mb-2 -translate-x-1/2",
  bottom: "top-full left-1/2 mt-2 -translate-x-1/2",
  left: "right-full top-1/2 mr-2 -translate-y-1/2",
  right: "left-full top-1/2 ml-2 -translate-y-1/2",
};

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  position = "top",
  className = "",
}) => {
  return (
    <span className={clsx("group relative inline-flex", className)}>
      {children}
      <span
        role="tooltip"
        className={clsx(
          "pointer-events-none absolute z-20 whitespace-nowrap rounded-lg border border-line-strong bg-elevated px-2.5 py-1.5 text-xs text-fg-soft opacity-0 shadow-float transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100",
          positionStyles[position],
        )}
      >
        {content}
      </span>
    </span>
  );
};

export default Tooltip;
