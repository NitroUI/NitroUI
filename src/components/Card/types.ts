import type React from "react";
import type { Orientation, Size } from "../../type/common";

export type Variant = "default" | "glass" | "gradient" | "minimal" | "outlined";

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
