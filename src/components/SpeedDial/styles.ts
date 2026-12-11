import type React from "react";
import { AlertTriangle, CheckCircle, Circle, HelpCircle, Info, XCircle } from "lucide-react";
import { variantStyles, type Variant } from "../theme";

export const variants: Record<
  Variant,
  { filled: string; outlined: string; icon: React.ElementType }
> = {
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
