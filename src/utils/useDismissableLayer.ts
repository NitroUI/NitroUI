import { useEffect, type RefObject } from "react";

interface UseDismissableLayerOptions {
  open: boolean;
  primaryRef?: RefObject<HTMLElement | null>;
  secondaryRef?: RefObject<HTMLElement | null>;
  onOutsidePointerDown?: () => void;
  onEscape?: (event: KeyboardEvent) => void;
}

export function useDismissableLayer({
  open,
  primaryRef,
  secondaryRef,
  onOutsidePointerDown,
  onEscape,
}: UseDismissableLayerOptions): void {
  useEffect(() => {
    if (!open || typeof document === "undefined") {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;

      if (primaryRef?.current?.contains(target) || secondaryRef?.current?.contains(target)) {
        return;
      }

      onOutsidePointerDown?.();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) {
        onEscape?.(event);
      }
    };

    if (onOutsidePointerDown) {
      document.addEventListener("mousedown", handlePointerDown);
    }

    if (onEscape) {
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, primaryRef, secondaryRef, onOutsidePointerDown, onEscape]);
}
