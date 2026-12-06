import React from "react";
import { Layers } from "lucide-react";
import { Badge } from "../Badge";
import type { InfoCardProps } from "./InfoCard.types";
import clsx from "../../utils/clsx";

export const InfoCard: React.FC<InfoCardProps> = ({
  title,
  description,
  className = "",
  badgeLabel = "Component documentation",
  badgeIcon = <Layers className="h-3.5 w-3.5" />,
}) => {
  const baseStyles: string =
    "relative overflow-hidden rounded-2xl border border-line bg-surface p-6 xl:p-10";

  return (
    <div className={clsx(baseStyles, className)}>
      <div className="relative space-y-4">
        <div>
          <Badge variant="neutral" size="md" className="gap-1.5">
            {badgeIcon}
            <span>{badgeLabel}</span>
          </Badge>
        </div>
        {title && (
          <h1 className="text-4xl font-medium tracking-tight text-fg sm:text-5xl">{title}</h1>
        )}
        {description && (
          <p className="max-w-2xl text-base leading-7 text-fg-muted">{description}</p>
        )}
      </div>
    </div>
  );
};

export default InfoCard;
