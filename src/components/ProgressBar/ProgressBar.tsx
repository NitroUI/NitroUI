import React from "react";
import clsx from "../../utils/clsx";

type ProgressVariant = "primary" | "success" | "warning" | "danger";

export interface ProgressBarProps {
  value: number;
  max?: number;
  showLabel?: boolean;
  label?: string;
  variant?: ProgressVariant;
  className?: string;
}

const variantStyles: Record<ProgressVariant, string> = {
  primary: "text-primary",
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger",
};

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  showLabel = true,
  label = "Progress",
  variant = "primary",
  className = "",
}) => {
  const safeValue = Math.max(0, Math.min(value, max));
  const percent = Math.round((safeValue / max) * 100);

  return (
    <div className={clsx("w-full", className)}>
      {showLabel && (
        <div className="mb-2 flex items-baseline justify-between">
          <span className="ui-caption">{label}</span>
          <span aria-hidden="true" className="ui-meta text-fg-soft">
            {percent}%
          </span>
        </div>
      )}
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={safeValue}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuetext={`${percent}%`}
        className="relative h-1.5 w-full overflow-hidden rounded-full bg-overlay/[0.08]"
      >
        <div
          className={clsx(
            "h-full rounded-full bg-current transition-[width] duration-500 ease-out",
            variantStyles[variant],
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
