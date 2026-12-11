import type React from "react";
import { CircleAlert, CircleCheck, CircleHelp, Info, TriangleAlert } from "lucide-react";
import type { Size } from "../../type/common";
import type { AlertStyle, AlertVariant } from "./types";

const neutralFilled = "border-line-strong bg-elevated";
const neutralOutlined = "border-line-strong bg-transparent";
const neutralTile = "border-line bg-overlay/[0.04] text-fg-soft";

export const alertSurface: Record<AlertVariant, Record<AlertStyle, string>> = {
  primary: {
    filled: neutralFilled,
    outlined: neutralOutlined,
  },
  white: {
    filled: neutralFilled,
    outlined: neutralOutlined,
  },
  secondary: {
    filled: neutralFilled,
    outlined: neutralOutlined,
  },
  text: {
    filled: "border-transparent bg-transparent",
    outlined: "border-transparent bg-transparent",
  },
  success: {
    filled: "border-success/25 bg-success/[0.08]",
    outlined: "border-success/30 bg-transparent",
  },
  info: {
    filled: "border-info/25 bg-info/[0.08]",
    outlined: "border-info/30 bg-transparent",
  },
  warning: {
    filled: "border-warning/25 bg-warning/[0.08]",
    outlined: "border-warning/30 bg-transparent",
  },
  help: {
    filled: "border-help/25 bg-help/[0.08]",
    outlined: "border-help/30 bg-transparent",
  },
  danger: {
    filled: "border-danger/25 bg-danger/[0.08]",
    outlined: "border-danger/30 bg-transparent",
  },
};

export const alertTile: Record<AlertVariant, string> = {
  primary: neutralTile,
  white: neutralTile,
  secondary: neutralTile,
  text: "border-transparent bg-overlay/[0.04] text-fg-subtle",
  success: "border-success/25 bg-success/[0.12] text-success",
  info: "border-info/25 bg-info/[0.12] text-info",
  warning: "border-warning/25 bg-warning/[0.12] text-warning",
  help: "border-help/25 bg-help/[0.12] text-help",
  danger: "border-danger/25 bg-danger/[0.12] text-danger",
};

export const alertTileSize: Record<Size, string> = {
  sm: "h-6 w-6 rounded-md",
  md: "h-7 w-7 rounded-lg",
  lg: "h-8 w-8 rounded-lg",
};

export const alertIconSize: Record<Size, number> = {
  sm: 13,
  md: 15,
  lg: 16,
};

export const alertTitleSize: Record<Size, string> = {
  sm: "text-[13px]",
  md: "text-sm",
  lg: "text-[15px]",
};

export const alertBodySize: Record<Size, string> = {
  sm: "text-xs",
  md: "text-[13px]",
  lg: "text-sm",
};

export const AlertSize: Record<Size, string> = {
  sm: "gap-2.5 px-3 py-2.5",
  md: "gap-3 px-4 py-3.5",
  lg: "gap-3.5 px-5 py-4",
};

export const defaultIcons: Record<AlertVariant, React.ElementType> = {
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
