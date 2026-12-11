import type React from "react";

export type FormVariant = "default" | "filled";
export type FormSize = "sm" | "md" | "lg";

export interface FormContextValue {
  variant: FormVariant;
  size: FormSize;
  disabled: boolean;
}

export interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  variant?: FormVariant;
  size?: FormSize;
  disabled?: boolean;
  children: React.ReactNode;
  className?: string;
}

export interface FormGroupProps {
  children: React.ReactNode;
  className?: string;
}

export interface FormLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
  optional?: boolean;
  children: React.ReactNode;
}

export interface FormDescriptionProps {
  children: React.ReactNode;
  className?: string;
}

export type FormMessageVariant = "error" | "success" | "warning" | "info";

export interface FormMessageProps {
  children: React.ReactNode;
  variant?: FormMessageVariant;
  className?: string;
}

export interface FormSectionProps {
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export interface FormRowProps {
  children: React.ReactNode;
  columns?: 2 | 3 | 4;
  className?: string;
}

export interface FormActionsProps {
  children: React.ReactNode;
  align?: "left" | "center" | "right" | "between";
  className?: string;
}
