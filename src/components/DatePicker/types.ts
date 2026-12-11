export type DatePickerMode = "single" | "range";

export interface DatePickerProps {
  value?: Date | null | [Date | null, Date | null];
  onChange?: (value: Date | null | [Date | null, Date | null]) => void;
  mode?: DatePickerMode;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  minDate?: Date;
  maxDate?: Date;
  error?: boolean;
  errorMessage?: string;
  clearable?: boolean;
  className?: string;
  id?: string;
}
