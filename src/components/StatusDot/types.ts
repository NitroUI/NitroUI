export type StatusDotVariant = "online" | "offline" | "away" | "busy";

export interface StatusDotProps {
  variant?: StatusDotVariant;
  label?: string;
  className?: string;
}
