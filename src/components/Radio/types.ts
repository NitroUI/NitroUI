import type React from "react";

export type RadioSize = "sm" | "md" | "lg";
export type RadioVariant = "primary" | "success" | "info" | "warning" | "danger";

export interface RadioGroupContextValue {
  name: string;
  value: string;
  onChange: (value: string) => void;
  variant?: RadioVariant;
  size?: RadioSize;
  disabled?: boolean;
}

export interface RadioGroupProps {
  name: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
  orientation?: "vertical" | "horizontal";
  variant?: RadioVariant;
  size?: RadioSize;
  disabled?: boolean;
  className?: string;
  label?: string;
}

export interface RadioProps {
  value: string;
  label?: string;
  description?: string;
  disabled?: boolean;
  size?: RadioSize;
  variant?: RadioVariant;
  className?: string;
  id?: string;
}
