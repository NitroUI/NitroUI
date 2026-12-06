import React from "react";
import clsx from "../../utils/clsx";

export interface PanelProps {
  title?: string;
  description?: string;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export const Panel: React.FC<PanelProps> = ({
  title,
  description,
  actions,
  children,
  className = "",
}) => (
  <section className={clsx("ui-surface min-w-0", className)}>
    {(title || description || actions) && (
      <header className="flex items-start justify-between gap-3 border-b border-line px-4 py-3">
        <div>
          {title && <h3 className="text-sm font-medium text-fg tracking-tight">{title}</h3>}
          {description && <p className="mt-1 text-xs text-fg-muted">{description}</p>}
        </div>
        {actions && <div>{actions}</div>}
      </header>
    )}
    <div className="p-4">{children}</div>
  </section>
);

export default Panel;
