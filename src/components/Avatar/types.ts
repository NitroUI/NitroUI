import type { Size } from "../../type/common";

export type AvatarShape = "circle" | "rounded" | "square";

export interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: Size;
  shape?: AvatarShape;
  className?: string;
}
