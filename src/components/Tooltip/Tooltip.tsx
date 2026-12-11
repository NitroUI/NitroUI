import React, { useId, useState } from "react";
import clsx from "../../utils/clsx";
import type { TooltipProps } from "./types";
import { positionStyles } from "./styles";

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  position = "top",
  className = "",
}) => {
  const [visible, setVisible] = useState(false);
  const tooltipId = useId();

  const child = React.isValidElement<{ "aria-describedby"?: string }>(children)
    ? React.cloneElement(children, {
        "aria-describedby": [
          typeof children.props["aria-describedby"] === "string"
            ? children.props["aria-describedby"]
            : "",
          tooltipId,
        ]
          .filter(Boolean)
          .join(" "),
      })
    : children;

  return (
    <span
      className={clsx("group relative inline-flex", className)}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {child}
      <span
        id={tooltipId}
        role="tooltip"
        aria-hidden={!visible}
        className={clsx(
          "pointer-events-none absolute z-20 whitespace-nowrap rounded-lg border border-line-strong bg-elevated px-2.5 py-1.5 text-xs text-fg-soft shadow-float transition-opacity duration-150",
          visible ? "opacity-100" : "opacity-0",
          positionStyles[position],
        )}
      >
        {content}
      </span>
    </span>
  );
};

export default Tooltip;
