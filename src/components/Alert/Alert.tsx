import React from "react";
import clsx from "../../utils/clsx";
import { CircleAlert, CircleCheck, CircleHelp, Info, TriangleAlert, X } from "lucide-react";
import { AlertSize, type AlertProps, type AlertVariant } from "./Alert.types";
import {
  alertBodySize,
  alertIconSize,
  alertSurface,
  alertTile,
  alertTileSize,
  alertTitleSize,
} from "./Alert.variants";

const defaultIcons: Record<AlertVariant, React.ElementType> = {
  primary: Info,
  white: Info,
  secondary: Info,
  text: Info,
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
  help: CircleHelp,
  danger: CircleAlert,
};

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      variant = "primary",
      styleType = "filled",
      size = "md",
      title,
      icon,
      action,
      onDismiss,
      dismissLabel = "Dismiss alert",
      children,
      className,
      ...props
    },
    ref,
  ) => {
    const Icon = icon ?? defaultIcons[variant];

    return (
      <article
        ref={ref}
        role="alert"
        className={clsx(
          "relative flex w-full items-start rounded-xl border text-fg shadow-highlight",
          alertSurface[variant][styleType],
          AlertSize[size],
          className,
        )}
        {...props}
      >
        <span
          aria-hidden="true"
          className={clsx(
            "mt-px inline-flex shrink-0 items-center justify-center border [&_svg]:shrink-0",
            alertTileSize[size],
            alertTile[variant],
          )}
        >
          <Icon size={alertIconSize[size]} />
        </span>

        <div className="min-w-0 flex-1">
          {title && (
            <h3
              className={clsx("font-medium leading-5 tracking-tight text-fg", alertTitleSize[size])}
            >
              {title}
            </h3>
          )}
          {children && (
            <div
              className={clsx("leading-5 text-fg-muted", alertBodySize[size], title && "mt-0.5")}
            >
              {children}
            </div>
          )}
          {action && <div className="mt-3 flex flex-wrap items-center gap-2">{action}</div>}
        </div>

        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label={dismissLabel}
            className="-mr-1 -mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-subtle ui-interactive ui-press ui-focus hover:bg-overlay/[0.06] hover:text-fg"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </article>
    );
  },
);

export default Alert;

Alert.displayName = "Alert";
