export type ToastVariant = "success" | "error" | "warning" | "info" | "default";
export type ToastPosition =
  "top-right" | "top-left" | "top-center" | "bottom-right" | "bottom-left" | "bottom-center";

export interface ToastItem {
  id: string;
  title?: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
  action?: { label: string; onClick: () => void };
  leaving?: boolean;
}
