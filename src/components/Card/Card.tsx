import React from "react";
import clsx from "../../utils/clsx";
import { ArrowUpRight } from "lucide-react";
import { Button } from "../Button";
import type { Orientation, Size } from "../../type/common";

type Variant = "default" | "glass" | "gradient" | "minimal" | "outlined";

export interface CardProps {
  title: string;
  description: string;
  eyebrow?: string;
  icon?: React.ReactNode;
  variant?: Variant;
  size?: Size;
  orientation?: Orientation;
  imageUrl?: string;
  buttonLabel?: string;
  onButtonClick?: () => void;
  className?: string;
  children?: React.ReactNode;
}

const variantStyles: Record<Variant, string> = {
  default: "ui-surface",
  glass: "border-line-strong bg-surface/95",
  gradient:
    "border-line-strong bg-[linear-gradient(125deg,transparent_18%,rgb(from_var(--nb-primary)_r_g_b/0.12)_48%,rgb(from_var(--nb-primary)_r_g_b/0.03)_58%,transparent_80%),linear-gradient(180deg,var(--nb-elevated)_0%,var(--nb-surface)_48%,var(--nb-canvas)_100%)] shadow-[inset_0_1px_0_rgb(from_var(--nb-primary)_r_g_b/0.22)]",
  minimal: "border-transparent bg-transparent hover:bg-overlay/[0.02]",
  outlined: "border-line-strong border-dashed bg-transparent",
};

const bodyPadding: Record<Size, string> = {
  sm: "p-3",
  md: "p-4",
  lg: "p-5",
};

const Card: React.FC<CardProps> = ({
  title,
  description,
  eyebrow,
  icon,
  variant = "default",
  size = "md",
  orientation = "vertical",
  imageUrl,
  buttonLabel = "Learn More",
  onButtonClick,
  className = "",
  children,
}) => {
  const horizontal = orientation === "horizontal";
  const hasHeader = Boolean(eyebrow || icon);

  return (
    <article
      className={clsx(
        "group relative w-full overflow-hidden rounded-2xl border p-2 text-fg",
        "transition-[border-color,background-color] duration-150 hover:border-line-strong",
        horizontal ? "flex flex-row items-stretch gap-2" : "flex flex-col gap-2",
        variantStyles[variant],
        className,
      )}
    >
      {imageUrl && (
        <div
          className={clsx(
            "relative shrink-0 overflow-hidden rounded-lg border border-line bg-inset",
            horizontal
              ? "w-[36%] min-w-[144px] max-w-[260px] self-stretch min-h-[144px]"
              : "aspect-[16/9] w-full",
          )}
        >
          <img src={imageUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
        </div>
      )}

      <div className={clsx("flex min-w-0 flex-1 flex-col", bodyPadding[size])}>
        {hasHeader && (
          <div className="mb-4 flex items-start justify-between gap-3">
            {eyebrow ? <span className="ui-caption pt-0.5">{eyebrow}</span> : <span />}
            {icon && (
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-inset text-fg-soft [&_svg]:h-4 [&_svg]:w-4">
                {icon}
              </span>
            )}
          </div>
        )}

        <h3 className="text-[15px] font-medium leading-snug text-fg">{title}</h3>
        <p className="mt-1 max-w-2xl text-[13px] leading-5 text-fg-muted">{description}</p>

        {children && <div className="mt-3">{children}</div>}

        <div className="min-h-4 flex-1" aria-hidden="true" />

        <div className="flex items-center justify-between gap-3 border-t border-line pt-3">
          {buttonLabel ? (
            <Button type="button" size="sm" variant="white" onClick={onButtonClick}>
              {buttonLabel}
            </Button>
          ) : (
            <span />
          )}
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line bg-inset text-fg-subtle transition-colors duration-150 group-hover:border-line-strong group-hover:text-fg"
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
};

export default Card;
