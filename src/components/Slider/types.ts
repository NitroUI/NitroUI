export type SliderVariant = "default" | "success" | "info" | "warning" | "danger";

export type SliderSize = "sm" | "md" | "lg";

export interface SliderProps {
  value?: number | [number, number];
  defaultValue?: number | [number, number];
  onChange?: (value: number | [number, number]) => void;
  min?: number;
  max?: number;
  step?: number;
  variant?: SliderVariant;
  size?: SliderSize;
  label?: string;
  showValue?: boolean;
  formatValue?: (value: number) => string;
  disabled?: boolean;
  marks?: boolean | Array<{ value: number; label?: string }>;
  className?: string;
  id?: string;
}
