export type SkeletonVariant = "line" | "circle" | "block";

export interface SkeletonProps {
  variant?: SkeletonVariant;
  width?: string | number;
  height?: string | number;
  className?: string;
}
