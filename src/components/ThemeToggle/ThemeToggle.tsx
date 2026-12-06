import React, { useCallback } from "react";
import clsx from "../../utils/clsx";
import { Moon, Palette, Sun, Zap } from "lucide-react";
import type { Size } from "../../type/common";
import { useSlidingIndicator } from "../../utils/useSlidingIndicator";
import { startThemeTransition } from "../../utils/themeTransition";
import { THEME_META, useTheme, type Theme } from "./useTheme";

export interface ThemeToggleProps {
  className?: string;
  size?: Size;
  showLabels?: boolean;
  themes?: Theme[];
  transitionDuration?: number;
}

const DEFAULT_THEMES: Theme[] = ["dark", "white", "nitro"];

const themeIcons: Partial<Record<Theme, React.ElementType>> = {
  dark: Moon,
  white: Sun,
  nitro: Zap,
};

const sizeStyles: Record<Size, { item: string; icon: string }> = {
  sm: { item: "h-7 px-2 text-xs", icon: "h-3.5 w-3.5" },
  md: { item: "h-8 px-2.5 text-[13px]", icon: "h-4 w-4" },
  lg: { item: "h-10 px-3 text-sm", icon: "h-[18px] w-[18px]" },
};

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  className = "",
  size = "sm",
  showLabels = false,
  themes,
  transitionDuration,
}) => {
  const { theme, setTheme } = useTheme();
  const list = themes ?? DEFAULT_THEMES;
  const indicator = useSlidingIndicator<HTMLButtonElement>(theme);

  const handleThemeChange = useCallback(
    (next: Theme, event: React.MouseEvent<HTMLElement>) => {
      if (next === theme) {
        return;
      }

      const rect = event.currentTarget.getBoundingClientRect();

      startThemeTransition(() => setTheme(next), {
        duration: transitionDuration,
        origin: { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
      });
    },
    [setTheme, theme, transitionDuration],
  );

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = list.findIndex((id) => id === theme);
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % list.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (currentIndex - 1 + list.length) % list.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = list.length - 1;
    }

    if (nextIndex === null) {
      return;
    }

    event.preventDefault();
    const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]');
    buttons[nextIndex]?.focus();
    buttons[nextIndex]?.click();
  };

  return (
    <div
      ref={indicator.containerRef}
      role="radiogroup"
      aria-label="Theme"
      aria-orientation="horizontal"
      onKeyDown={handleKeyDown}
      className={clsx(
        "relative inline-flex items-center gap-0.5 rounded-xl border border-line bg-inset p-1",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={clsx(
          "pointer-events-none absolute left-0 top-0 rounded-lg ui-active",
          indicator.animate && "transition-[transform,width,height] duration-500 ease-glide",
          !indicator.rect && "opacity-0",
        )}
        style={
          indicator.rect
            ? {
                transform: `translate(${indicator.rect.left}px, ${indicator.rect.top}px)`,
                width: indicator.rect.width,
                height: indicator.rect.height,
              }
            : undefined
        }
      />
      {list.map((id) => {
        const active = theme === id;
        const meta = THEME_META[id];
        const Icon = themeIcons[id] ?? Palette;
        return (
          <button
            key={id}
            ref={indicator.register(id)}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={meta.label}
            title={meta.label}
            tabIndex={active ? 0 : -1}
            onClick={(event) => handleThemeChange(id, event)}
            className={clsx(
              "relative inline-flex items-center justify-center gap-1.5 rounded-lg border border-transparent transition-colors duration-300 ui-focus",
              sizeStyles[size].item,
              active ? "text-fg" : "text-fg-subtle hover:text-fg-soft",
            )}
          >
            <Icon
              aria-hidden="true"
              className={clsx(sizeStyles[size].icon, active && id === "nitro" && "text-primary")}
            />
            {showLabels && <span>{meta.label}</span>}
          </button>
        );
      })}
    </div>
  );
};

export default ThemeToggle;
