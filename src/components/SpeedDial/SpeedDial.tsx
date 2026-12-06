import React, { useId, useRef, useState } from "react";
import { AlertTriangle, CheckCircle, Circle, HelpCircle, Info, XCircle } from "lucide-react";
import { variantStyles, type Variant } from "../theme";

type SpeedDialAction = {
  id: string;
  label: string;
  icon: React.ElementType;
  onClick: () => void;
};

type Direction = "up" | "down" | "left" | "right";

const variants: Record<Variant, { filled: string; outlined: string; icon: React.ElementType }> = {
  primary: {
    ...variantStyles.primary,
    icon: Info,
  },
  white: {
    ...variantStyles.white,
    icon: Circle,
  },
  secondary: {
    ...variantStyles.secondary,
    icon: Circle,
  },
  success: {
    ...variantStyles.success,
    icon: CheckCircle,
  },
  info: {
    ...variantStyles.info,
    icon: Info,
  },
  warning: {
    ...variantStyles.warning,
    icon: AlertTriangle,
  },
  help: {
    ...variantStyles.help,
    icon: HelpCircle,
  },
  danger: {
    ...variantStyles.danger,
    icon: XCircle,
  },
  text: {
    ...variantStyles.text,
    icon: Info,
  },
};

interface SpeedDialProps {
  actions: SpeedDialAction[];
  variant?: Variant;
  direction?: Direction;
  className?: string;
}

const SpeedDial: React.FC<SpeedDialProps> = ({
  actions,
  variant = "primary",
  direction = "up",
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);

  const getDirectionStyles = () => {
    switch (direction) {
      case "up":
        return "bottom-14 right-0 flex flex-col-reverse items-end gap-2";
      case "down":
        return "top-14 right-0 flex flex-col items-end gap-2";
      case "left":
        return "bottom-0 right-14 flex flex-row-reverse items-center gap-2";
      case "right":
        return "bottom-0 left-14 flex flex-row items-center gap-2";
      default:
        return "bottom-14 right-0 flex flex-col-reverse items-end gap-2";
    }
  };

  const getClosedTransform = () => {
    switch (direction) {
      case "down":
        return "-translate-y-2";
      case "left":
        return "translate-x-2";
      case "right":
        return "-translate-x-2";
      case "up":
      default:
        return "translate-y-2";
    }
  };

  return (
    <div
      className={`relative ${className}`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          event.preventDefault();
          setIsOpen(false);
          triggerRef.current?.focus();
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className={`h-12 w-12 rounded-2xl ${variants[variant].filled} flex items-center justify-center ui-interactive ui-press ui-focus transition-transform duration-300 ${
          isOpen ? "rotate-45" : ""
        }`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close actions" : "Open actions"}
        aria-expanded={isOpen}
        aria-controls={menuId}
      >
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d={isOpen ? "M6 18L18 6M6 6l12 12" : "M12 6v12m6-6H6"}
          />
        </svg>
      </button>

      <div
        id={menuId}
        role="group"
        aria-label="Actions"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`absolute ${getDirectionStyles()} transition-[transform,opacity] duration-200 ${
          isOpen
            ? "opacity-100 translate-x-0 translate-y-0"
            : `opacity-0 ${getClosedTransform()} pointer-events-none`
        }`}
      >
        {actions.map((action, index) => (
          <button
            key={action.id}
            type="button"
            className={`ui-elevated flex items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-fg-soft hover:text-fg hover:bg-elevated-2 ui-interactive ui-press opacity-0 ${
              isOpen ? "opacity-100" : ""
            }`}
            style={{ transitionDelay: `${(index + 1) * 50}ms` }}
            onClick={() => {
              action.onClick();
              setIsOpen(false);
              triggerRef.current?.focus();
            }}
          >
            <action.icon aria-hidden="true" className="h-4 w-4 text-fg-subtle" />
            <span className="text-sm">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SpeedDial;
