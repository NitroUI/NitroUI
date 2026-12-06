import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

export type FloatingPlacement = "top" | "bottom";
export type FloatingAlign = "start" | "end";

export interface UseFloatingPanelOptions {
  open: boolean;
  placement?: FloatingPlacement;
  align?: FloatingAlign;
  gutter?: number;
  maxHeight?: number;
  matchTriggerWidth?: boolean;
  panelWidth?: number;
}

export interface UseFloatingPanelResult<T extends HTMLElement = HTMLButtonElement> {
  triggerRef: React.RefObject<T | null>;
  panelRef: React.RefObject<HTMLDivElement | null>;
  style: CSSProperties | null;
}

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const VIEWPORT_PADDING = 8;
const MIN_USEFUL_HEIGHT = 160;
const DEFAULT_MAX_HEIGHT = 288;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

export function useFloatingPanel<T extends HTMLElement = HTMLButtonElement>({
  open,
  placement: preferredPlacement = "bottom",
  align = "start",
  gutter = 6,
  maxHeight = DEFAULT_MAX_HEIGHT,
  matchTriggerWidth = true,
  panelWidth,
}: UseFloatingPanelOptions): UseFloatingPanelResult<T> {
  const triggerRef = useRef<T>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<CSSProperties | null>(null);

  const update = useCallback(() => {
    const trigger = triggerRef.current;

    if (!trigger || typeof window === "undefined") {
      return;
    }

    const rect = trigger.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    const spaceBelow = viewportHeight - rect.bottom - gutter - VIEWPORT_PADDING;
    const spaceAbove = rect.top - gutter - VIEWPORT_PADDING;

    let placement = preferredPlacement;

    if (
      preferredPlacement === "bottom" &&
      spaceBelow < Math.min(maxHeight, MIN_USEFUL_HEIGHT) &&
      spaceAbove > spaceBelow
    ) {
      placement = "top";
    } else if (
      preferredPlacement === "top" &&
      spaceAbove < Math.min(maxHeight, MIN_USEFUL_HEIGHT) &&
      spaceBelow > spaceAbove
    ) {
      placement = "bottom";
    }

    const available = Math.max(0, placement === "bottom" ? spaceBelow : spaceAbove);
    const resolvedWidth = matchTriggerWidth ? rect.width : (panelWidth ?? rect.width);
    const width = Math.min(resolvedWidth, viewportWidth - VIEWPORT_PADDING * 2);
    const anchorLeft = align === "end" ? rect.right - width : rect.left;
    const left = clamp(anchorLeft, VIEWPORT_PADDING, viewportWidth - width - VIEWPORT_PADDING);

    const next: CSSProperties = {
      position: "fixed",
      left,
      width,
      maxHeight: Math.min(maxHeight, available),
      zIndex: 1000,
    };

    if (placement === "bottom") {
      next.top = rect.bottom + gutter;
    } else {
      next.bottom = viewportHeight - rect.top + gutter;
    }

    setStyle((prev) => {
      if (
        prev &&
        prev.top === next.top &&
        prev.bottom === next.bottom &&
        prev.left === next.left &&
        prev.width === next.width &&
        prev.maxHeight === next.maxHeight
      ) {
        return prev;
      }

      return next;
    });
  }, [align, gutter, matchTriggerWidth, maxHeight, panelWidth, preferredPlacement]);

  useIsoLayoutEffect(() => {
    if (!open) {
      setStyle(null);
      return;
    }

    update();
  }, [open, update]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleChange = () => update();

    window.addEventListener("resize", handleChange);
    window.addEventListener("scroll", handleChange, true);

    const trigger = triggerRef.current;
    const observer =
      trigger && typeof ResizeObserver !== "undefined" ? new ResizeObserver(handleChange) : null;

    if (observer && trigger) {
      observer.observe(trigger);
    }

    return () => {
      window.removeEventListener("resize", handleChange);
      window.removeEventListener("scroll", handleChange, true);
      observer?.disconnect();
    };
  }, [open, update]);

  return { triggerRef, panelRef, style };
}
