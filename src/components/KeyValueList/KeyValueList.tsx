import React from "react";
import clsx from "../../utils/clsx";

export interface KeyValueItem {
  key: string;
  value: React.ReactNode;
}

export interface KeyValueListProps {
  items: KeyValueItem[];
  className?: string;
}

export const KeyValueList: React.FC<KeyValueListProps> = ({ items, className = "" }) => (
  <dl className={clsx("ui-surface w-full divide-y divide-line overflow-hidden", className)}>
    {items.map((item) => (
      <div key={item.key} className="grid grid-cols-2 gap-3 px-4 py-3 text-sm">
        <dt className="text-fg-muted">{item.key}</dt>
        <dd className="text-right text-[13px] tabular-nums text-fg-soft">{item.value}</dd>
      </div>
    ))}
  </dl>
);

export default KeyValueList;
