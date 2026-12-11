import type { Size } from "../../type/common";
import type { Variant } from "../theme";

export const trackOn: Record<Variant, string> = {
  primary:
    "border-primary/50 bg-primary/30 shadow-[inset_0_1px_2px_rgb(0_0_0/calc(0.3*var(--nb-sk)))]",
  white:
    "border-overlay/30 bg-overlay/[0.18] shadow-[inset_0_1px_2px_rgb(0_0_0/calc(0.35*var(--nb-sk)))]",
  secondary:
    "border-overlay/20 bg-overlay/[0.1] shadow-[inset_0_1px_2px_rgb(0_0_0/calc(0.35*var(--nb-sk)))]",
  success:
    "border-success/40 bg-success/25 shadow-[inset_0_1px_2px_rgb(0_0_0/calc(0.3*var(--nb-sk)))]",
  info: "border-info/40 bg-info/25 shadow-[inset_0_1px_2px_rgb(0_0_0/calc(0.3*var(--nb-sk)))]",
  warning:
    "border-warning/40 bg-warning/25 shadow-[inset_0_1px_2px_rgb(0_0_0/calc(0.3*var(--nb-sk)))]",
  help: "border-help/40 bg-help/25 shadow-[inset_0_1px_2px_rgb(0_0_0/calc(0.3*var(--nb-sk)))]",
  danger:
    "border-danger/40 bg-danger/25 shadow-[inset_0_1px_2px_rgb(0_0_0/calc(0.3*var(--nb-sk)))]",
  text: "border-overlay/20 bg-overlay/[0.1] shadow-[inset_0_1px_2px_rgb(0_0_0/calc(0.35*var(--nb-sk)))]",
};

export const knobOn: Record<Variant, string> = {
  primary: "bg-primary-hi",
  white: "bg-fg",
  secondary: "bg-fg-soft",
  success: "bg-success",
  info: "bg-info",
  warning: "bg-warning",
  help: "bg-help",
  danger: "bg-danger",
  text: "bg-fg-soft",
};

export const geometry: Record<Size, { w: number; h: number; knob: number; inset: number }> = {
  sm: { w: 34, h: 20, knob: 14, inset: 2 },
  md: { w: 42, h: 24, knob: 18, inset: 2 },
  lg: { w: 52, h: 30, knob: 24, inset: 2 },
};
