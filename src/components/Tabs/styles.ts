import { AlertTriangle, CheckCircle, Circle, HelpCircle, Info, XCircle } from "lucide-react";
import type React from "react";
import type { Variant } from "../theme";

export const variants: Record<Variant, { icon: React.ElementType }> = {
  primary: { icon: Info },
  white: { icon: Circle },
  secondary: { icon: Circle },
  success: { icon: CheckCircle },
  info: { icon: Info },
  warning: { icon: AlertTriangle },
  help: { icon: HelpCircle },
  danger: { icon: XCircle },
  text: { icon: Info },
};

export const accentText: Record<Variant, string> = {
  primary: "text-primary",
  white: "text-fg",
  secondary: "text-fg-soft",
  success: "text-success",
  info: "text-info",
  warning: "text-warning",
  help: "text-help",
  danger: "text-danger",
  text: "text-fg-soft",
};
