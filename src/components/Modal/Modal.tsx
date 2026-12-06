import React, { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import type { Size } from "../../type/common";
import { X } from "lucide-react";
import { focusFirst, trapFocus } from "../../utils/focus";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  ariaLabel?: string;
  size?: Size;
  children?: React.ReactNode;
  className?: string;
  footer?: React.ReactNode;
}

const sizeStyles: Record<Size, string> = {
  sm: "w-full max-w-md",
  md: "w-full max-w-lg",
  lg: "w-full max-w-2xl",
};

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  ariaLabel,
  size = "md",
  children,
  className = "",
  footer,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen || typeof document === "undefined") {
      return;
    }

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;

    if (dialog) {
      focusFirst(dialog, dialog);
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!dialogRef.current) {
        return;
      }

      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      trapFocus(dialogRef.current, event);
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const modalContent = (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-auto bg-black/60 p-4 transition-opacity duration-200"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className={`ui-elevated animate-fade-up overflow-hidden outline-none ${sizeStyles[size]} ${className}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-label={title ? undefined : (ariaLabel ?? "Dialog")}
      >
        {title && (
          <div className="flex justify-between items-center gap-4 px-5 py-4 border-b border-line">
            <h3 id={titleId} className="text-base font-medium text-fg">
              {title}
            </h3>
            <button
              type="button"
              onClick={onClose}
              className="flex h-7 w-7 items-center justify-center rounded-lg text-fg-subtle hover:bg-overlay/[0.06] hover:text-fg ui-interactive ui-press ui-focus"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        <div className="px-5 py-5 text-sm leading-6 text-fg-muted">{children}</div>

        {footer && (
          <div className="flex items-center justify-end gap-2 border-t border-line bg-black/20 px-5 py-3">
            {footer}
          </div>
        )}
      </div>
    </div>
  );

  if (typeof document !== "undefined") {
    return createPortal(modalContent, document.body);
  }

  return modalContent;
};

export default Modal;
