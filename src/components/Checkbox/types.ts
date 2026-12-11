export type CheckboxSize = "sm" | "md" | "lg";
export type CheckboxVariant = "primary" | "success" | "info" | "warning" | "danger";

export interface CheckboxProps {
  checked?: boolean;
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  size?: CheckboxSize;
  variant?: CheckboxVariant;
  className?: string;
  id?: string;
}
