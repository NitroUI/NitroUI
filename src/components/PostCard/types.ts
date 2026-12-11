import type React from "react";

export type Variant = "default" | "glass" | "gradient" | "minimal" | "outlined";
export type Size = "sm" | "md" | "lg";
export type Orientation = "vertical" | "horizontal";
export type TextSIze = "sm" | "md" | "lg";

export interface CardProps {
  title?: string;
  description?: string;
  variant?: Variant;
  size?: Size;
  tags?: string[];
  views?: number;
  orientation?: Orientation;
  textSize?: TextSIze;
  imageUrl?: string;
  date?: string;
  className?: string;
  children?: React.ReactNode;
}
