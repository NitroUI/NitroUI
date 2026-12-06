import React from "react";
import clsx from "../../utils/clsx";
import { X } from "lucide-react";

type ChipVariant = "filled" | "outlined";

export interface ChipProps {
  label: string;
  variant?: ChipVariant;
  onRemove?: () => void;
  className?: string;
}

const variantStyles: Record<ChipVariant, string> = {
  filled: "ui-active",
  outlined: "bg-transparent text-fg-soft border border-line-strong hover:border-fg-faint",
};

export const Chip: React.FC<ChipProps> = ({
  label,
  variant = "filled",
  onRemove,
  className = "",
}) => (
  <span
    className={clsx(
      "inline-flex h-7 items-center gap-1.5 rounded-lg pl-2.5 pr-2 text-[13px] tracking-tight ui-interactive",
      variantStyles[variant],
      className,
    )}
  >
    {label}
    {onRemove && (
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${label}`}
        className="-mr-0.5 rounded-md p-0.5 text-fg-subtle hover:bg-overlay/10 hover:text-fg ui-interactive ui-press"
      >
        <X aria-hidden="true" className="h-3 w-3" />
      </button>
    )}
  </span>
);

export default Chip;
