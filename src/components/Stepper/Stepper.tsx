import React from "react";
import clsx from "../../utils/clsx";
import { Check } from "lucide-react";

export interface StepperItem {
  id: string;
  label: string;
}

export interface StepperProps {
  items: StepperItem[];
  activeStep: number;
  className?: string;
}

export const Stepper: React.FC<StepperProps> = ({ items, activeStep, className = "" }) => (
  <ol className={clsx("flex w-full items-center", className)}>
    {items.map((item, index) => {
      const isComplete = index < activeStep;
      const isActive = index === activeStep;
      return (
        <li
          key={item.id}
          aria-current={isActive ? "step" : undefined}
          className={clsx("flex items-center", index < items.length - 1 && "flex-1")}
        >
          <div
            className={clsx(
              "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs tabular-nums ui-interactive",
              isComplete && "border-success/30 bg-success/[0.12] text-success",
              isActive && "ui-active text-primary",
              !isComplete && !isActive && "border-line bg-inset text-fg-subtle",
            )}
          >
            {isComplete ? <Check aria-hidden="true" className="h-4 w-4" /> : index + 1}
          </div>
          <span
            className={clsx(
              "ms-2.5 whitespace-nowrap text-sm",
              isActive ? "text-fg" : "hidden text-fg-subtle sm:inline",
            )}
          >
            {item.label}
          </span>
          {index < items.length - 1 && (
            <span
              className={clsx("mx-3 h-px min-w-4 flex-1", isComplete ? "bg-success/40" : "bg-line")}
            />
          )}
        </li>
      );
    })}
  </ol>
);

export default Stepper;
