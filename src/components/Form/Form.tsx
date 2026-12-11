import React from "react";
import clsx from "../../utils/clsx";
import { FormContext } from "./FormContext";
import type {
  FormProps,
  FormGroupProps,
  FormLabelProps,
  FormDescriptionProps,
  FormMessageProps,
  FormSectionProps,
  FormRowProps,
  FormActionsProps,
} from "./types";
import { messageStyles, alignStyles } from "./styles";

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

export const FormGroup: React.FC<FormGroupProps> = ({ children, className = "" }) => (
  <div className={clsx("flex flex-col gap-1.5", className)}>{children}</div>
);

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

export const FormDescription: React.FC<FormDescriptionProps> = ({ children, className = "" }) => (
  <p className={clsx("text-xs text-fg-subtle leading-relaxed", className)}>{children}</p>
);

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

export const FormRow: React.FC<FormRowProps> = ({ children, columns = 2, className = "" }) => {
  const colClass = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-4" }[columns];
  return <div className={clsx("grid grid-cols-1 gap-4", colClass, className)}>{children}</div>;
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
