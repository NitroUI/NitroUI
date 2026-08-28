import React, { useState } from "react";
import { AlertTriangle, CheckCircle, Circle, HelpCircle, Info, XCircle } from "lucide-react";
import { variantStyles, type Variant } from "../theme";

type TabItem = {
  id: string;
  label: string;
  content: React.ReactNode;
  icon?: React.ElementType;
};

const variants: Record<Variant, { filled: string; outlined: string; icon: React.ElementType }> = {
  primary: {
    ...variantStyles.primary,
    icon: Info,
  },
  white: {
    ...variantStyles.white,
    icon: Circle,
  },
  secondary: {
    ...variantStyles.secondary,
    icon: Circle,
  },
  success: {
    ...variantStyles.success,
    icon: CheckCircle,
  },
  info: {
    ...variantStyles.info,
    icon: Info,
  },
  warning: {
    ...variantStyles.warning,
    icon: AlertTriangle,
  },
  help: {
    ...variantStyles.help,
    icon: HelpCircle,
  },
  danger: {
    ...variantStyles.danger,
    icon: XCircle,
  },
  text: {
    ...variantStyles.text,
    icon: Info,
  },
};

interface TabsProps {
  items: TabItem[];
  variant?: Variant;
  defaultTabId?: string;
  className?: string;
}

const Tabs: React.FC<TabsProps> = ({
  items,
  variant = "primary",
  defaultTabId = items[0]?.id,
  className = "",
}) => {
  const [activeTabId, setActiveTabId] = useState<string | number>(defaultTabId);

  const handleTabClick = (id: string) => {
    setActiveTabId(id);
  };

  return (
    <div className={`w-full max-w-2xl flex flex-col md:flex-row ${className}`}>
      <div
        className="flex md:flex-col w-full md:w-1/4 pr-0 md:pr-4 gap-2"
        role="tablist"
        aria-orientation="vertical"
      >
        {items.map((item) => {
          const Icon = item.icon || variants[variant].icon;
          return (
            <button
              type="button"
              key={item.id}
              className={`rounded-xl flex items-center gap-2 px-3 py-2 text-xs sm:text-sm md:text-base font-medium tracking-tight transition-all duration-200 ease-in-out ${
                activeTabId === item.id ? `${variants[variant].filled}` : variants[variant].outlined
              } ui-interactive`}
              onClick={() => handleTabClick(item.id)}
              aria-selected={activeTabId === item.id}
              role="tab"
              id={`tab-${item.id}`}
              aria-controls={`panel-${item.id}`}
            >
              <Icon className="h-4 w-4 flex-shrink-0" />
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item) => (
        <div
          key={item.id}
          id={`panel-${item.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${item.id}`}
          className={`p-2 sm:p-3 md:p-4 ui-surface-muted text-slate-700 text-xs sm:text-sm md:text-base tracking-tight transition-all duration-300 ease-in-out flex-1 ${
            activeTabId === item.id ? "opacity-100 scale-100" : "opacity-0 scale-95 hidden"
          }`}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
};

export default Tabs;
