import React from "react";
import clsx from "../../utils/clsx";

type DividerOrientation = "horizontal" | "vertical";

export interface DividerProps {
  orientation?: DividerOrientation;
  label?: string;
  className?: string;
}

export const Divider: React.FC<DividerProps> = ({
  orientation = "horizontal",
  label,
  className = "",
}) => {
  if (orientation === "vertical") {
    return (
      <div className={clsx("inline-block h-full w-px bg-line", className)} aria-hidden="true" />
    );
  }

  if (!label) {
    return <hr className={clsx("h-px w-full border-0 bg-line", className)} />;
  }

  return (
    <div className={clsx("flex w-full items-center gap-3 text-[11px] text-fg-subtle", className)}>
      <span className="h-px flex-1 bg-line" />
      <span>{label}</span>
      <span className="h-px flex-1 bg-line" />
    </div>
  );
};

export default Divider;
