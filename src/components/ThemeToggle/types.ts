import type { Size } from "../../type/common";
import type { Theme } from "./useTheme";

export interface ThemeToggleProps {
  className?: string;
  size?: Size;
  showLabels?: boolean;
  themes?: Theme[];
  transitionDuration?: number;
}
