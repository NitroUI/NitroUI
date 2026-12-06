import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  createContext,
  useContext,
  useId,
} from "react";
import clsx from "../../utils/clsx";

type PopoverPlacement =
  | "top"
  | "top-start"
  | "top-end"
  | "bottom"
  | "bottom-start"
  | "bottom-end"
  | "left"
  | "left-start"
  | "left-end"
  | "right"
  | "right-start"
  | "right-end";

type PopoverTrigger = "click" | "hover";

interface PopoverContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  triggerRef: React.RefObject<HTMLElement | null>;
  contentRef: React.RefObject<HTMLDivElement | null>;
  contentId: string;
  ariaLabel?: string;
  placement?: PopoverPlacement;
}

const PopoverContext = createContext<PopoverContextValue | null>(null);

export interface PopoverProps {
  children: React.ReactNode;
  placement?: PopoverPlacement;
  trigger?: PopoverTrigger;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  offset?: number;
  ariaLabel?: string;
  className?: string;
}

export const Popover: React.FC<PopoverProps> & {
  Trigger: typeof PopoverTriggerComponent;
  Content: typeof PopoverContent;
} = ({
  children,
  placement: rootPlacement,
  trigger = "click",
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
  ariaLabel,
  className = "",
}) => {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen! : uncontrolledOpen;

  const triggerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const contentId = useId();

  const setOpen = useCallback(
    (val: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(val);
      }

      onOpenChange?.(val);
    },
    [isControlled, onOpenChange],
  );

  const open = useCallback(() => setOpen(true), [setOpen]);
  const close = useCallback(() => setOpen(false), [setOpen]);
  const toggle = useCallback(() => setOpen(!isOpen), [setOpen, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handler = (e: MouseEvent) => {
      const target = e.target as Node;

      if (!triggerRef.current?.contains(target) && !contentRef.current?.contains(target)) {
        close();
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isOpen, close]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, close]);

  return (
    <PopoverContext.Provider
      value={{
        isOpen,
        open,
        close,
        toggle,
        triggerRef,
        contentRef,
        contentId,
        ariaLabel,
        placement: rootPlacement,
      }}
    >
      <div
        className={clsx("relative inline-flex", className)}
        onMouseEnter={trigger === "hover" ? open : undefined}
        onMouseLeave={trigger === "hover" ? close : undefined}
      >
        {children}
      </div>
    </PopoverContext.Provider>
  );
};

export interface PopoverTriggerProps {
  children: React.ReactElement;
  asChild?: boolean;
}

const PopoverTriggerComponent: React.FC<PopoverTriggerProps> = ({ children }) => {
  const ctx = useContext(PopoverContext);

  if (!ctx) {
    throw new Error("<Popover.Trigger> must be inside <Popover>");
  }

  const trigger = children as React.ReactElement<{
    onClick?: (event: React.MouseEvent) => void;
  }>;

  return React.cloneElement(trigger, {
    ref: ctx.triggerRef,
    onClick: (e: React.MouseEvent) => {
      trigger.props.onClick?.(e);
      ctx.toggle();
    },
    "aria-expanded": ctx.isOpen,
    "aria-haspopup": "dialog",
    "aria-controls": ctx.isOpen ? ctx.contentId : undefined,
  } as never);
};

export interface PopoverContentProps {
  children: React.ReactNode;
  placement?: PopoverPlacement;
  offset?: number;
  className?: string;
  arrow?: boolean;
}

const placementStyles: Record<PopoverPlacement, string> = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  "top-start": "bottom-full left-0 mb-2",
  "top-end": "bottom-full right-0 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  "bottom-start": "top-full left-0 mt-2",
  "bottom-end": "top-full right-0 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
  "left-start": "right-full top-0 mr-2",
  "left-end": "right-full bottom-0 mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
  "right-start": "left-full top-0 ml-2",
  "right-end": "left-full bottom-0 ml-2",
};

const PopoverContent: React.FC<PopoverContentProps> = ({
  children,
  placement: explicitPlacement,
  className = "",
}) => {
  const ctx = useContext(PopoverContext);

  if (!ctx) {
    throw new Error("<Popover.Content> must be inside <Popover>");
  }

  if (!ctx.isOpen) {
    return null;
  }

  const resolvedPlacement = explicitPlacement ?? ctx.placement ?? "bottom";

  const content = (
    <div
      ref={ctx.contentRef}
      id={ctx.contentId}
      role="dialog"
      aria-label={ctx.ariaLabel ?? "Popover"}
      tabIndex={-1}
      className={clsx(
        "absolute z-50 min-w-[200px] outline-none",
        placementStyles[resolvedPlacement],
      )}
    >
      <div
        className={clsx(
          "animate-fade-up ui-elevated rounded-xl p-1 text-sm text-fg-soft",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );

  return content;
};

Popover.Trigger = PopoverTriggerComponent;
Popover.Content = PopoverContent;

export default Popover;
