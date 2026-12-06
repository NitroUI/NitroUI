import React from "react";
import clsx from "../../utils/clsx";
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from "lucide-react";

type BannerVariant = "info" | "success" | "warning" | "danger";

export interface BannerProps {
  title: string;
  description?: string;
  variant?: BannerVariant;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

const variantIcons: Record<BannerVariant, { color: string; icon: React.ElementType }> = {
  info: { color: "text-info", icon: Info },
  success: { color: "text-success", icon: CheckCircle2 },
  warning: { color: "text-warning", icon: AlertTriangle },
  danger: { color: "text-danger", icon: AlertCircle },
};

export const Banner: React.FC<BannerProps> = ({
  title,
  description,
  variant = "info",
  icon,
  action,
  className = "",
}) => {
  const { color, icon: DefaultIcon } = variantIcons[variant];

  return (
    <section className={clsx("ui-surface w-full px-5 py-4", className)}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <span aria-hidden="true" className={clsx("mt-0.5 shrink-0", color)}>
            {icon ?? <DefaultIcon className="h-4 w-4" />}
          </span>
          <div className="min-w-0">
            <h3 className="text-sm font-medium tracking-tight text-fg">{title}</h3>
            {description && <p className="mt-0.5 text-sm text-fg-muted">{description}</p>}
          </div>
        </div>
        {action && <div className="flex shrink-0 items-center gap-2">{action}</div>}
      </div>
    </section>
  );
};

export default Banner;
