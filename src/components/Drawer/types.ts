import type React from "react";
import type { Variant } from "../theme";

export type Direction = "left" | "right" | "top" | "bottom";

export interface DrawerProps {
  children: React.ReactNode;
  variant?: Variant;
  direction?: Direction;
  className?: string;
  ariaLabel?: string;
}
