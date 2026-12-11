import type { SliderSize, SliderVariant } from "./types";

export const trackColors: Record<SliderVariant, string> = {
  default: "bg-primary text-primary",
  success: "bg-success text-success",
  info: "bg-info text-info",
  warning: "bg-warning text-warning",
  danger: "bg-danger text-danger",
};

export const trackSizes: Record<SliderSize, string> = {
  sm: "h-1",
  md: "h-1.5",
  lg: "h-2",
};
