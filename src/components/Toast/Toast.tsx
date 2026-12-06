import React, { useEffect, useRef, useCallback, useState } from "react";
import clsx from "../../utils/clsx";
import { createPortal } from "react-dom";
import { Bell, CircleAlert, CircleCheck, Info, TriangleAlert, X } from "lucide-react";

import { ToastContext } from "./ToastContext";
import type { ToastItem, ToastPosition, ToastVariant } from "./Toast.types";

export type { ToastItem, ToastPosition, ToastVariant } from "./Toast.types";

const EXIT_MS = 320;

export interface ToastProviderProps {
  children: React.ReactNode;
  position?: ToastPosition;
  maxToasts?: number;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({
  children,
  position = "bottom-right",
  maxToasts = 5,
}) => {
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);
  const timers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  const dismiss = useCallback((id: string) => {
    const timer = timers.current.get(id);

    if (timer) {
      clearTimeout(timer);
      timers.current.delete(id);
    }

    setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, leaving: true } : t)));
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), EXIT_MS);
  }, []);

  const toast = useCallback(
    (item: Omit<ToastItem, "id">): string => {
      const id = Math.random().toString(36).slice(2);
      const duration = item.duration ?? 4000;

      setToasts((prev) => {
        const next = [{ ...item, id }, ...prev];
        return next.slice(0, maxToasts);
      });

      if (duration > 0) {
        const timer = setTimeout(() => dismiss(id), duration);
        timers.current.set(id, timer);
      }

      return id;
    },
    [dismiss, maxToasts],
  );

  const dismissAll = useCallback(() => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current.clear();
    setToasts([]);
  }, []);

  useEffect(() => {
    const pending = timers.current;

    return () => {
      pending.forEach((t) => clearTimeout(t));
    };
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, toast, dismiss, dismissAll }}>
      {children}
      <ToastContainer toasts={toasts} position={position} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
};

const positionStyles: Record<ToastPosition, string> = {
  "top-right": "top-4 right-4 items-end",
  "top-left": "top-4 left-4 items-start",
  "top-center": "top-4 left-1/2 -translate-x-1/2 items-center",
  "bottom-right": "bottom-4 right-4 items-end",
  "bottom-left": "bottom-4 left-4 items-start",
  "bottom-center": "bottom-4 left-1/2 -translate-x-1/2 items-center",
};

interface ToastContainerProps {
  toasts: ToastItem[];
  position: ToastPosition;
  onDismiss: (id: string) => void;
}

const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, position, onDismiss }) => {
  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      role="region"
      aria-label="Notifications"
      className={clsx("fixed z-[9999] flex flex-col pointer-events-none", positionStyles[position])}
    >
      {toasts.map((t) => (
        <ToastCard
          key={t.id}
          toast={t}
          onDismiss={onDismiss}
          fromTop={position.startsWith("top")}
        />
      ))}
    </div>,
    document.body,
  );
};

const variantConfig: Record<ToastVariant, { ring: string; icon: React.ElementType }> = {
  success: {
    ring: "bg-success/15 text-success ring-1 ring-inset ring-success/30",
    icon: CircleCheck,
  },
  error: {
    ring: "bg-danger/15 text-danger ring-1 ring-inset ring-danger/30",
    icon: CircleAlert,
  },
  warning: {
    ring: "bg-warning/15 text-warning ring-1 ring-inset ring-warning/30",
    icon: TriangleAlert,
  },
  info: {
    ring: "bg-info/15 text-info ring-1 ring-inset ring-info/30",
    icon: Info,
  },
  default: {
    ring: "bg-inset/80 text-fg-muted ring-1 ring-inset ring-line-strong",
    icon: Bell,
  },
};

interface ToastCardProps {
  toast: ToastItem;
  onDismiss: (id: string) => void;
  fromTop: boolean;
}

const ToastCard: React.FC<ToastCardProps> = ({ toast, onDismiss, fromTop }) => {
  const cfg = variantConfig[toast.variant ?? "default"];
  const Icon = cfg.icon;
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setEntered(true));
    });

    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, []);

  const visible = entered && !toast.leaving;

  return (
    <div
      className={clsx(
        "grid w-[380px] max-w-[calc(100vw-2rem)] motion-reduce:transition-none",
        toast.leaving
          ? "transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.4,0,1,1)]"
          : "transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        visible ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
      )}
    >
      <div className={clsx("min-h-0", visible ? "overflow-visible" : "overflow-hidden")}>
        <div className={fromTop ? "pb-2" : "pt-2"}>
          <div
            role={toast.variant === "error" ? "alert" : "status"}
            className={clsx(
              "group pointer-events-auto relative flex w-full items-center gap-3 overflow-hidden",
              "rounded-2xl border border-line-strong bg-elevated/80 px-3.5 py-3 shadow-float backdrop-blur-xl",
              "motion-reduce:transition-none",
              toast.leaving
                ? "transition-[transform] duration-300 ease-[cubic-bezier(0.4,0,1,1)]"
                : "transition-[transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              visible
                ? "translate-y-0 scale-100"
                : fromTop
                  ? "-translate-y-3 scale-[0.96]"
                  : "translate-y-3 scale-[0.96]",
            )}
          >
            <span
              aria-hidden="true"
              className={clsx(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
                cfg.ring,
              )}
            >
              <Icon className="h-3.5 w-3.5" />
            </span>

            <div className="min-w-0 flex-1 pt-0.5">
              {toast.title && (
                <p className="text-sm font-medium tracking-tight leading-5 text-fg">
                  {toast.title}
                </p>
              )}
              {toast.description && (
                <p className="mt-0.5 text-[13px] leading-relaxed text-fg-muted">
                  {toast.description}
                </p>
              )}
              {toast.action && (
                <button
                  type="button"
                  onClick={toast.action.onClick}
                  className="mt-2.5 inline-flex h-7 items-center rounded-lg border border-line bg-inset px-2.5 text-xs font-medium text-fg-soft shadow-highlight ui-interactive ui-press ui-focus hover:border-line-strong hover:text-fg"
                >
                  {toast.action.label}
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss"
              className="-mr-1 -mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-transparent text-fg-subtle ui-interactive ui-press ui-focus hover:border-line hover:bg-inset hover:text-fg"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToastProvider;
