import type React from "react";
import type { Variant } from "../theme";

export type TabItem = {
  id: string;
  label: string;
  content: React.ReactNode;
  icon?: React.ElementType;
};

export interface TabsProps {
  items: TabItem[];
  variant?: Variant;
  defaultTabId?: string;
  className?: string;
}
