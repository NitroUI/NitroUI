import type React from "react";
import type { Size } from "../../type/common";
import type { Variant } from "../theme";

export type Appearance = "filled" | "outlined";

export type Variants = {
  [key in Variant]: {
    [key in Appearance]: string;
  };
};

export type Sizes = {
  [key in Size]: string;
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  appearance?: Appearance;
  loading?: boolean;
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
}
