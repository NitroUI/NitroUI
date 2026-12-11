import { createContext, useContext } from "react";
import type { FormContextValue } from "./types";

export const FormContext = createContext<FormContextValue>({
  variant: "default",
  size: "md",
  disabled: false,
});

export const useFormContext = () => useContext(FormContext);
