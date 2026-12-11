import React, { useRef, useState, useCallback, createContext, useContext, useId } from "react";
import clsx from "../../utils/clsx";
import { useDismissableLayer } from "../../utils/useDismissableLayer";
import type {
  PopoverContentProps,
  PopoverContextValue,
  PopoverProps,
  PopoverTriggerProps,
} from "./types";
import { placementStyles } from "./styles";

const PopoverContext = createContext<PopoverContextValue | null>(null);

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
  const handleEscape = useCallback(() => {
    close();
    triggerRef.current?.focus();
  }, [close]);

  useDismissableLayer({
    open: isOpen,
    primaryRef: triggerRef,
    secondaryRef: contentRef,
    onOutsidePointerDown: close,
    onEscape: handleEscape,
  });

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
