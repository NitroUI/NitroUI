import type { StatusDotVariant } from "./types";

export const variantStyles: Record<StatusDotVariant, string> = {
  online: "text-success",
  offline: "text-fg-faint",
  away: "text-warning",
  busy: "text-danger",
};
