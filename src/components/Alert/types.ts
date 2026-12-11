import type React from "react";
import type { Size } from "../../type/common";
import type { Variant } from "../theme";

export type AlertVariant = Variant;
export type AlertStyle = "filled" | "outlined";

export interface AlertProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: AlertVariant;
  styleType?: AlertStyle;
  title?: React.ReactNode;
  size?: Size;
  icon?: React.ElementType;
  action?: React.ReactNode;
  onDismiss?: () => void;
  dismissLabel?: string;
}
