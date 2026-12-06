import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import clsx from "../../utils/clsx";
import { type Variant } from "../theme";
import { safeHref } from "../../utils/safeHref";

export interface BottomNavbarItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href?: string;
  disabled?: boolean;
  badge?: number;
}

export interface BottomNavbarProps {
  items: BottomNavbarItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  onItemClick?: (item: BottomNavbarItem) => void;
  variant?: Variant;
  surface?: "glass" | "solid" | "muted";
  fixed?: boolean;
  floating?: boolean;
  safeAreaInset?: boolean;
  showLabels?: boolean;
  className?: string;
  containerClassName?: string;
  itemClassName?: string;
  activeItemClassName?: string;
  iconClassName?: string;
  labelClassName?: string;
  ariaLabel?: string;
}

interface Rect {
  left: number;
  top: number;
  width: number;
  height: number;
}

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const accentStyles: Record<Variant, string> = {
  primary: "text-primary",
  white: "text-fg",
  secondary: "text-fg-soft",
  success: "text-success",
  info: "text-info",
  warning: "text-warning",
  help: "text-help",
  danger: "text-danger",
  text: "text-fg",
};

const surfaceStyles: Record<NonNullable<BottomNavbarProps["surface"]>, string> = {
  glass: "border-line-strong bg-elevated/80 backdrop-blur-md shadow-float",
  solid: "ui-elevated",
  muted: "border-line bg-inset",
};

const EASE = "cubic-bezier(0.4, 0, 0.2, 1)";
const SLIDE_MS = 420;

const layoutTrack = (track: HTMLElement, activeId: string): Rect | null => {
  const buttons = Array.from(track.querySelectorAll<HTMLElement>("[data-nav-item]"));

  if (buttons.length === 0 || buttons.some((button) => button.offsetWidth === 0)) {
    return null;
  }

  const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
  const parts = buttons.map((button) => {
    const style = getComputedStyle(button);
    const base =
      parseFloat(style.paddingLeft) +
      parseFloat(style.paddingRight) +
      (button.querySelector<HTMLElement>("[data-nav-icon]")?.offsetWidth ?? 0);
    const label = button.querySelector<HTMLElement>("[data-nav-label]")?.offsetWidth ?? 0;
    return { button, base, label, active: button.dataset.navItem === activeId };
  });

  const gaps = gap * (parts.length - 1);
  const bases = parts.reduce((sum, part) => sum + part.base, 0);
  track.style.minWidth = `${bases + gaps + Math.max(0, ...parts.map((part) => part.label))}px`;

  const content = parts.map((part) => part.base + (part.active ? part.label : 0));
  const share =
    Math.max(0, track.clientWidth - content.reduce((a, b) => a + b, 0) - gaps) / parts.length;

  let left = 0;

  for (let i = 0; i < parts.length; i++) {
    const width = content[i] + share;

    if (parts[i].active) {
      return { left, top: parts[i].button.offsetTop, width, height: parts[i].button.offsetHeight };
    }

    left += width + gap;
  }

  return null;
};

export const BottomNavbar: React.FC<BottomNavbarProps> = ({
  items,
  value,
  defaultValue,
  onValueChange,
  onItemClick,
  variant = "primary",
  surface = "glass",
  fixed = true,
  floating = true,
  safeAreaInset = true,
  showLabels = true,
  className = "",
  containerClassName = "",
  itemClassName = "",
  activeItemClassName = "",
  iconClassName = "",
  labelClassName = "",
  ariaLabel = "Bottom navigation",
}) => {
  const [internalValue, setInternalValue] = useState<string>(defaultValue ?? items[0]?.id ?? "");
  const activeItemId = value ?? internalValue;

  const trackRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const [animate, setAnimate] = useState(false);

  useIsoLayoutEffect(() => {
    const track = trackRef.current;
    const pill = pillRef.current;

    if (!track || !pill) {
      return;
    }

    const place = () => {
      const rect = layoutTrack(track, activeItemId);

      if (!rect) {
        pill.style.opacity = "0";
        return;
      }

      pill.style.opacity = "1";
      pill.style.transform = `translate(${rect.left}px, ${rect.top}px)`;
      pill.style.width = `${rect.width}px`;
      pill.style.height = `${rect.height}px`;
    };

    place();

    if (typeof ResizeObserver === "undefined") {
      return;
    }

    const observer = new ResizeObserver(place);
    observer.observe(track);
    return () => observer.disconnect();
  }, [activeItemId, items, showLabels]);

  useEffect(() => {
    if (animate || typeof requestAnimationFrame === "undefined") {
      return;
    }

    const frame = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(frame);
  }, [animate]);

  const handleItemClick = (item: BottomNavbarItem) => {
    if (item.disabled) {
      return;
    }

    onItemClick?.(item);
    onValueChange?.(item.id);

    if (value === undefined) {
      setInternalValue(item.id);
    }

    const href = safeHref(item.href);

    if (!href || typeof window === "undefined") {
      return;
    }

    const target = href.startsWith("#") ? document.getElementById(href.slice(1)) : null;

    if (target) {
      const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", href);
    } else {
      globalThis.location.assign(href);
    }
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label={ariaLabel}
      className={clsx(
        "z-40",
        floating
          ? clsx(
              "flex justify-center px-4",
              fixed ? "fixed inset-x-0 bottom-0" : "w-full",
              fixed && (safeAreaInset ? "pb-[max(env(safe-area-inset-bottom),1rem)]" : "pb-4"),
            )
          : clsx(
              "w-full border-t rounded-none",
              surfaceStyles[surface],
              fixed && "fixed bottom-0 left-0 right-0",
              safeAreaInset && "pb-[max(env(safe-area-inset-bottom),0px)]",
            ),
        className,
      )}
    >
      <div
        className={clsx(
          floating
            ? clsx("max-w-full rounded-[22px] border p-1.5", surfaceStyles[surface])
            : "flex justify-center px-2 py-1.5",
          containerClassName,
        )}
      >
        <div ref={trackRef} className="relative flex max-w-full items-center gap-1">
          <span
            ref={pillRef}
            aria-hidden="true"
            style={{
              opacity: 0,
              transition: animate
                ? `transform ${SLIDE_MS}ms ${EASE}, width ${SLIDE_MS}ms ${EASE}, height ${SLIDE_MS}ms ${EASE}, opacity 200ms ease`
                : "none",
            }}
            className={clsx(
              "pointer-events-none absolute left-0 top-0 rounded-2xl ui-active",
              "will-change-[transform,width] motion-reduce:!transition-none",
              activeItemClassName,
            )}
          />

          {items.map((item) => {
            const active = item.id === activeItemId;
            const expanded = active && showLabels;

            return (
              <button
                key={item.id}
                data-nav-item={item.id}
                type="button"
                disabled={item.disabled}
                onClick={() => handleItemClick(item)}
                aria-current={active ? "page" : undefined}
                aria-label={item.label}
                title={expanded ? undefined : item.label}
                className={clsx(
                  "group relative flex h-11 min-w-11 shrink-0 grow items-center justify-center rounded-2xl px-3.5",
                  "transition-[color,background-color] duration-300 ui-press ui-focus",
                  "disabled:cursor-not-allowed disabled:opacity-40",
                  active ? "text-fg" : "text-fg-subtle hover:bg-overlay/[0.04] hover:text-fg-soft",
                  itemClassName,
                )}
              >
                <span
                  data-nav-icon=""
                  className={clsx(
                    "relative inline-flex shrink-0 items-center justify-center transition-colors duration-300",
                    "[&_svg]:h-[18px] [&_svg]:w-[18px]",
                    active && accentStyles[variant],
                    iconClassName,
                  )}
                >
                  {item.icon}
                  {typeof item.badge === "number" && item.badge > 0 && (
                    <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full border border-primary bg-primary px-1 text-[11px] font-medium tabular-nums leading-none text-primary-fg">
                      {item.badge > 99 ? "99+" : item.badge}
                    </span>
                  )}
                </span>

                {showLabels && (
                  <span
                    aria-hidden="true"
                    data-nav-reveal=""
                    style={{
                      transition: `grid-template-columns ${SLIDE_MS}ms ${EASE}, ${
                        expanded ? "opacity 260ms ease 140ms" : "opacity 140ms ease"
                      }`,
                    }}
                    className={clsx(
                      "grid motion-reduce:!transition-none",
                      expanded ? "grid-cols-[1fr] opacity-100" : "grid-cols-[0fr] opacity-0",
                    )}
                  >
                    <span className="min-w-0 overflow-hidden">
                      <span
                        data-nav-label=""
                        className={clsx(
                          "block w-max max-w-[136px] overflow-hidden whitespace-nowrap pl-2 text-[13px] font-medium tracking-tight",
                          labelClassName,
                        )}
                      >
                        {item.label}
                      </span>
                    </span>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default BottomNavbar;
