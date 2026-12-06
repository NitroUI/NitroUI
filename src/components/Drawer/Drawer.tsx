import React, { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft } from "lucide-react";
import { variantStyles, type Variant } from "../theme";
import { focusFirst, trapFocus } from "../../utils/focus";

type Direction = "left" | "right" | "top" | "bottom";

interface DrawerProps {
  children: React.ReactNode;
  variant?: Variant;
  direction?: Direction;
  className?: string;
  ariaLabel?: string;
}

const Drawer: React.FC<DrawerProps> = ({
  children,
  variant = "primary",
  direction = "left",
  className = "",
  ariaLabel = "Drawer",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const getDirectionStyles = () => {
    switch (direction) {
      case "left":
        return {
          transform: isOpen ? "translateX(0)" : "translateX(-100%)",
          width: "300px",
          height: "100vh",
          top: 0,
          left: 0,
        };
      case "right":
        return {
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          width: "300px",
          height: "100vh",
          top: 0,
          right: 0,
        };
      case "top":
        return {
          transform: isOpen ? "translateY(0)" : "translateY(-100%)",
          width: "100vw",
          height: "200px",
          top: 0,
          left: 0,
        };
      case "bottom":
        return {
          transform: isOpen ? "translateY(0)" : "translateY(100%)",
          width: "100vw",
          height: "200px",
          bottom: 0,
          left: 0,
        };
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (drawerRef.current && !drawerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (typeof document === "undefined") {
      return;
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || typeof document === "undefined") {
      return;
    }

    const drawer = drawerRef.current;
    const trigger = triggerRef.current;

    if (drawer) {
      focusFirst(drawer, drawer);
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!drawerRef.current) {
        return;
      }

      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        return;
      }

      trapFocus(drawerRef.current, event);
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      trigger?.focus();
    };
  }, [isOpen]);

  const drawerContent = (
    <>
      <div
        aria-hidden="true"
        className={`fixed inset-0 bg-black/60 transition-opacity duration-200 z-30 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />
      <div
        ref={drawerRef}
        id={panelId}
        role="dialog"
        aria-modal={isOpen || undefined}
        aria-label={ariaLabel}
        aria-hidden={!isOpen || undefined}
        inert={!isOpen}
        tabIndex={-1}
        className={`fixed ui-elevated rounded-none p-5 outline-none overflow-y-auto transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] z-40 ${
          direction === "left"
            ? "!rounded-r-2xl border-l-0"
            : direction === "right"
              ? "!rounded-l-2xl border-r-0"
              : direction === "top"
                ? "!rounded-b-2xl border-t-0"
                : "!rounded-t-2xl border-b-0"
        }`}
        style={getDirectionStyles()}
      >
        {children}
      </div>
    </>
  );

  return (
    <div className={`relative ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        className={`h-10 w-10 rounded-xl ${variantStyles[variant].filled} flex items-center justify-center ui-interactive ui-press ui-focus z-50`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={ariaLabel}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        <ChevronLeft
          aria-hidden="true"
          className={`h-4 w-4 transition-transform duration-300 ${isOpen ? "" : "rotate-180"}`}
        />
      </button>
      {typeof document !== "undefined" ? createPortal(drawerContent, document.body) : drawerContent}
    </div>
  );
};

export default Drawer;
