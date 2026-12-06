import React from "react";
import clsx from "../../utils/clsx";

export interface TimelineItem {
  id: string;
  title: string;
  description?: string;
  timestamp?: string;
}

export interface TimelineProps {
  items: TimelineItem[];
  className?: string;
}

export const Timeline: React.FC<TimelineProps> = ({ items, className = "" }) => (
  <ol className={clsx("relative ms-1 border-s border-dashed border-line-strong", className)}>
    {items.map((item) => (
      <li key={item.id} className="ms-5 pb-6 last:pb-0">
        <span className="absolute -start-[5px] mt-1.5 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-canvas" />
        <div className="flex items-baseline justify-between gap-3">
          <h4 className="text-sm font-medium text-fg">{item.title}</h4>
          {item.timestamp && <p className="ui-meta shrink-0">{item.timestamp}</p>}
        </div>
        {item.description && <p className="mt-1 text-sm text-fg-muted">{item.description}</p>}
      </li>
    ))}
  </ol>
);

export default Timeline;
