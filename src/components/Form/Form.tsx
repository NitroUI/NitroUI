import React from "react";
import clsx from "../../utils/clsx";
import { FormContext, type FormSize, type FormVariant } from "./FormContext";

export interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  variant?: FormVariant;
  size?: FormSize;
  disabled?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const Form: React.FC<FormProps> = ({
  variant = "default",
  size = "md",
  disabled = false,
  children,
  className = "",
  ...rest
}) => (
  <FormContext.Provider value={{ variant, size, disabled }}>
    <form noValidate className={clsx("w-full", className)} {...rest}>
      {children}
    </form>
  </FormContext.Provider>
);

export interface FormGroupProps {
  children: React.ReactNode;
  className?: string;
}

export const FormGroup: React.FC<FormGroupProps> = ({ children, className = "" }) => (
  <div className={clsx("flex flex-col gap-1.5", className)}>{children}</div>
);

export interface FormLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
  optional?: boolean;
  children: React.ReactNode;
}

export const FormLabel: React.FC<FormLabelProps> = ({
  required,
  optional,
  children,
  className = "",
  ...rest
}) => (
  <label
    className={clsx("text-[13px] font-medium text-fg-soft flex items-center gap-1", className)}
    {...rest}
  >
    {children}
    {required && (
      <>
        <span aria-hidden="true" className="text-danger text-xs">
          *
        </span>
        <span className="sr-only">(required)</span>
      </>
    )}
    {optional && <span className="ui-meta font-normal">optional</span>}
  </label>
);

export interface FormDescriptionProps {
  children: React.ReactNode;
  className?: string;
}

export const FormDescription: React.FC<FormDescriptionProps> = ({ children, className = "" }) => (
  <p className={clsx("text-xs text-fg-subtle leading-relaxed", className)}>{children}</p>
);

export type FormMessageVariant = "error" | "success" | "warning" | "info";

export interface FormMessageProps {
  children: React.ReactNode;
  variant?: FormMessageVariant;
  className?: string;
}

const messageStyles: Record<FormMessageVariant, string> = {
  error: "text-danger",
  success: "text-success",
  warning: "text-warning",
  info: "text-info",
};

export const FormMessage: React.FC<FormMessageProps> = ({
  children,
  variant = "error",
  className = "",
}) => (
  <p
    role={variant === "error" ? "alert" : undefined}
    className={clsx("text-xs font-medium", messageStyles[variant], className)}
  >
    {children}
  </p>
);

export interface FormSectionProps {
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export const FormSection: React.FC<FormSectionProps> = ({
  title,
  description,
  children,
  className = "",
}) => (
  <div className={clsx("border-b border-line pb-6 last:border-0 last:pb-0", className)}>
    {(title || description) && (
      <div className="mb-4">
        {title && <h3 className="text-sm font-medium text-fg">{title}</h3>}
        {description && <p className="mt-0.5 text-xs text-fg-subtle">{description}</p>}
      </div>
    )}
    <div className="flex flex-col gap-4">{children}</div>
  </div>
);

export interface FormRowProps {
  children: React.ReactNode;
  columns?: 2 | 3 | 4;
  className?: string;
}

export const FormRow: React.FC<FormRowProps> = ({ children, columns = 2, className = "" }) => {
  const colClass = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-4" }[columns];
  return <div className={clsx("grid grid-cols-1 gap-4", colClass, className)}>{children}</div>;
};

export interface FormActionsProps {
  children: React.ReactNode;
  align?: "left" | "center" | "right" | "between";
  className?: string;
}

const alignStyles: Record<NonNullable<FormActionsProps["align"]>, string> = {
  left: "justify-start",
  center: "justify-center",
  right: "justify-end",
  between: "justify-between",
};

export const FormActions: React.FC<FormActionsProps> = ({
  children,
  align = "right",
  className = "",
}) => (
  <div className={clsx("flex flex-wrap items-center gap-3 pt-2", alignStyles[align], className)}>
    {children}
  </div>
);

export const FormRoot = Object.assign(Form, {
  Group: FormGroup,
  Label: FormLabel,
  Description: FormDescription,
  Message: FormMessage,
  Section: FormSection,
  Row: FormRow,
  Actions: FormActions,
});

export default FormRoot;
