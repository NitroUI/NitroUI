import type React from "react";
import type { Size } from "../../type/common";

export type IconButtonVariant = "default" | "primary" | "danger";

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  variant?: IconButtonVariant;
  size?: Size;
  label: string;
}
