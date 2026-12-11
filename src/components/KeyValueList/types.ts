import type React from "react";

export interface KeyValueItem {
  key: string;
  value: React.ReactNode;
}

export interface KeyValueListProps {
  items: KeyValueItem[];
  className?: string;
}
