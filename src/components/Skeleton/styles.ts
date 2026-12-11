import type { SkeletonVariant } from "./types";

export const skeletonSizes: Record<
  SkeletonVariant,
  { width: string; height: string; shape: string }
> = {
  line: { width: "100%", height: "12px", shape: "rounded-full" },
  circle: { width: "40px", height: "40px", shape: "rounded-full" },
  block: { width: "100%", height: "120px", shape: "rounded-xl" },
};
