import type React from "react";
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from "lucide-react";
import type { BannerVariant } from "./types";

export const variantIcons: Record<BannerVariant, { color: string; icon: React.ElementType }> = {
  info: { color: "text-info", icon: Info },
  success: { color: "text-success", icon: CheckCircle2 },
  warning: { color: "text-warning", icon: AlertTriangle },
  danger: { color: "text-danger", icon: AlertCircle },
};
