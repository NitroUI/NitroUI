import React, { createContext, useContext, forwardRef } from "react";
import clsx from "../../utils/clsx";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from "lucide-react";
import type { KbdProps, KbdGroupProps, KbdKey, KbdSize, KbdVariant } from "./Kbd.types";
import { baseKbdStyles, variantStyles, sizeStyles, KBD_KEY_MAP } from "./Kbd.variants";

interface KbdContextValue {
  size?: KbdSize;
  variant?: KbdVariant;
}

const KbdContext = createContext<KbdContextValue | null>(null);

const ARROW_ICONS: Record<string, React.ElementType> = {
  "↑": ArrowUp,
  "↓": ArrowDown,
  "←": ArrowLeft,
  "→": ArrowRight,
};

const isSymbolGlyph = (value: string) =>
  [...value].length === 1 && /[^\p{L}\p{N}\s+\-/.,]/u.test(value);

function resolveKey(key: KbdKey): { display: string; title?: string } {
  const normalized = key.toLowerCase();

  if (normalized in KBD_KEY_MAP) {
    return {
      display: KBD_KEY_MAP[normalized].symbol,
      title: KBD_KEY_MAP[normalized].title,
    };
  }

  return {
    display: key.length === 1 ? key.toUpperCase() : key,
  };
}

const SingleKbd = forwardRef<
  HTMLElement,
  KbdProps & { displayContent?: React.ReactNode; resolvedTitle?: string }
>(
  (
    {
      children,
      displayContent,
      resolvedTitle,
      variant: propVariant,
      size: propSize,
      className = "",
      title,
      "aria-label": ariaLabel,
      ...props
    },
    ref,
  ) => {
    const context = useContext(KbdContext);
    const variant = propVariant ?? context?.variant ?? "outline";
    const size = propSize ?? context?.size ?? "sm";

    const raw = displayContent ?? children;
    const Arrow = typeof raw === "string" ? ARROW_ICONS[raw] : undefined;
    const content = Arrow ? (
      <Arrow className="h-[1em] w-[1em]" strokeWidth={2.25} aria-label={raw as string} />
    ) : typeof raw === "string" && isSymbolGlyph(raw) ? (
      <span className="font-sans text-[1.15em] leading-none">{raw}</span>
    ) : (
      raw
    );
    const computedTitle = title ?? resolvedTitle;
    const computedAriaLabel = ariaLabel ?? resolvedTitle;

    return (
      <kbd
        ref={ref}
        title={computedTitle}
        aria-label={computedAriaLabel}
        className={clsx(baseKbdStyles, variantStyles[variant], sizeStyles[size], className)}
        {...props}
      >
        {content}
      </kbd>
    );
  },
);

SingleKbd.displayName = "SingleKbd";

export const KbdGroup = forwardRef<HTMLDivElement, KbdGroupProps>(
  ({ children, size, variant, separator, className = "", ...props }, ref) => {
    const items = React.Children.toArray(children);

    return (
      <KbdContext.Provider value={{ size, variant }}>
        <div
          ref={ref}
          role="group"
          className={clsx("inline-flex items-center gap-1", className)}
          {...props}
        >
          {items.map((child, index) => (
            <React.Fragment key={index}>
              {index > 0 && separator !== undefined && (
                <span aria-hidden="true" className="select-none text-[10px] text-fg-faint">
                  {separator}
                </span>
              )}
              {child}
            </React.Fragment>
          ))}
        </div>
      </KbdContext.Provider>
    );
  },
);

KbdGroup.displayName = "KbdGroup";

export const KbdRoot = forwardRef<HTMLElement, KbdProps>(
  ({ children, keys, separator, variant, size, className = "", ...props }, ref) => {
    if (Array.isArray(keys) && keys.length > 1) {
      return (
        <span className={clsx("inline-flex items-center gap-1", className)}>
          {keys.map((keyItem, index) => {
            const { display, title } = resolveKey(keyItem);
            return (
              <React.Fragment key={index}>
                {index > 0 && separator !== undefined && (
                  <span aria-hidden="true" className="select-none text-[10px] text-fg-faint">
                    {separator}
                  </span>
                )}
                <SingleKbd
                  variant={variant}
                  size={size}
                  displayContent={display}
                  resolvedTitle={title}
                  {...props}
                />
              </React.Fragment>
            );
          })}
        </span>
      );
    }

    if (keys !== undefined) {
      const singleKey = Array.isArray(keys) ? keys[0] : keys;
      const { display, title } = resolveKey(singleKey);
      return (
        <SingleKbd
          ref={ref}
          variant={variant}
          size={size}
          displayContent={display}
          resolvedTitle={title}
          className={className}
          {...props}
        />
      );
    }

    return (
      <SingleKbd ref={ref} variant={variant} size={size} className={className} {...props}>
        {children}
      </SingleKbd>
    );
  },
);

KbdRoot.displayName = "Kbd";

export const Kbd = Object.assign(KbdRoot, {
  Group: KbdGroup,
});

export default Kbd;
