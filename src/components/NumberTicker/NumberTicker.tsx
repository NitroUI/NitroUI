import React from "react";
import clsx from "../../utils/clsx";
import type { NumberTickerProps } from "./types";

export const NumberTicker: React.FC<NumberTickerProps> = ({
  value,
  label,
  prefix = "",
  suffix = "",
  className = "",
}) => (
  <div className={clsx("ui-surface p-5", className)}>
    {label && <p className="text-sm text-fg-muted">{label}</p>}
    <p className="mt-2 text-3xl font-medium tabular-nums tracking-tight text-fg">
      {prefix}
      {new Intl.NumberFormat().format(value)}
      {suffix}
    </p>
  </div>
);

export default NumberTicker;
