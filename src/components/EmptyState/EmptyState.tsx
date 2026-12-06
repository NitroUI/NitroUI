import React from "react";
import clsx from "../../utils/clsx";

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  icon,
  action,
  className = "",
}) => (
  <div
    className={clsx(
      "relative flex w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-line-strong bg-surface p-8 text-center",
      className,
    )}
  >
    {icon && (
      <div className="relative mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-fg-soft ui-active">
        {icon}
      </div>
    )}
    <h3 className="relative text-base font-medium text-fg">{title}</h3>
    {description && <p className="relative mt-1.5 max-w-sm text-sm text-fg-muted">{description}</p>}
    {action && <div className="relative mt-5">{action}</div>}
  </div>
);

export default EmptyState;
