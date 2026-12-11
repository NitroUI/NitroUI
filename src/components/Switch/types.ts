import type { Size } from "../../type/common";
import type { Variant } from "../theme";

export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  size?: Size;
  variant?: Variant;
  label?: string;
  disabled?: boolean;
  className?: string;
  id?: string;
}
