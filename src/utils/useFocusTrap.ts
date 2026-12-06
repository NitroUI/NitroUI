import { useEffect, type RefObject } from "react";
import { focusFirst, trapFocus } from "./focus";

interface UseFocusTrapOptions {
  open: boolean;
  containerRef: RefObject<HTMLElement | null>;
  restoreFocusRef?: RefObject<HTMLElement | null>;
  onEscape: () => void;
}

export function useFocusTrap({
  open,
  containerRef,
  restoreFocusRef,
  onEscape,
}: UseFocusTrapOptions): void {
  useEffect(() => {
    if (!open || typeof document === "undefined") {
      return;
    }

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const focusTarget = restoreFocusRef ? restoreFocusRef.current : previouslyFocused;
    const container = containerRef.current;

    if (container) {
      focusFirst(container, container);
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      const currentContainer = containerRef.current;

      if (!currentContainer) {
        return;
      }

      if (event.key === "Escape") {
        event.preventDefault();
        onEscape();
        return;
      }

      trapFocus(currentContainer, event);
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      focusTarget?.focus?.();
    };
  }, [open, containerRef, restoreFocusRef, onEscape]);
}
