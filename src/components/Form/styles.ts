import type { FormActionsProps, FormMessageVariant } from "./types";

export const messageStyles: Record<FormMessageVariant, string> = {
  error: "text-danger",
  success: "text-success",
  warning: "text-warning",
  info: "text-info",
};

export const alignStyles: Record<NonNullable<FormActionsProps["align"]>, string> = {
  left: "justify-start",
  center: "justify-center",
  right: "justify-end",
  between: "justify-between",
};
