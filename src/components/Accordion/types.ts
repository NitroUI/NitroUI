import type React from "react";
import type { Variant } from "../theme";

export interface VariantConfig {
  tile: string;
}

export type AccordionItem = { id: string; header: string; content: React.ReactNode };

export interface AccordionProps {
  items: AccordionItem[];
  variant?: Variant;
  allowMultiple?: boolean;
  defaultOpenIds?: string[];
  className?: string;
}
