import type React from "react";
import type { Size } from "../../type/common";

export type Variant = "default" | "outlined" | "filled";

export interface InputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "size" | "value" | "onChange" | "placeholder"
> {
  type?: "text" | "password" | "search" | "email" | "number";
  variant?: Variant;
  size?: Size;
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  error?: boolean;
  errorMessage?: string;
  className?: string;
  id?: string;
  clearable?: boolean;
}
