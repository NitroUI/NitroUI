import type React from "react";
import type { Variant } from "../theme";

export type SpeedDialAction = {
  id: string;
  label: string;
  icon: React.ElementType;
  onClick: () => void;
};

export type Direction = "up" | "down" | "left" | "right";

export interface SpeedDialProps {
  actions: SpeedDialAction[];
  variant?: Variant;
  direction?: Direction;
  className?: string;
}
