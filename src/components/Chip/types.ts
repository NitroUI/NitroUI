export type ChipVariant = "filled" | "outlined";

export interface ChipProps {
  label: string;
  variant?: ChipVariant;
  onRemove?: () => void;
  className?: string;
}
