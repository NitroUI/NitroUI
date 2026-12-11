import type React from "react";
import type { Variant } from "../theme";

export type SelectOption = {
  id: string;
  label: string;
  icon?: React.ElementType;
};

export type Placement = "top" | "bottom";

export interface SelectProps {
  options: SelectOption[];
  variant?: Variant;
  defaultOptionId?: string;
  className?: string;
  placement?: Placement;
  ariaLabel?: string;
  onOptionSelect?: (id: string) => void;
}
