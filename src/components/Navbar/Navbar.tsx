import React, { useEffect, useId, useRef, useState } from "react";
import { Menu, X, Search } from "lucide-react";
import clsx from "../../utils/clsx";
import { Kbd } from "../Kbd";
import { useSlidingIndicator } from "../../utils/useSlidingIndicator";
import { safeHref } from "../../utils/safeHref";
import { type Variant } from "../theme";
import type { BorderRadius } from "../../type/common";

interface NavItem {
  id: string;
  label: string;
  href: string;
  icon?: React.ElementType | React.ReactNode;
}

interface NavbarProps {
  variant?: Variant;
  surface?: "glass" | "solid" | "muted";
  rounded?: BorderRadius;
  floating?: boolean;
  sticky?: boolean;
  centerItems?: boolean;
  items?: NavItem[];
  activeItemId?: string;
  onItemClick?: (item: NavItem) => void;
  logo?: React.ReactNode;
  startSlot?: React.ReactNode;
  endSlot?: React.ReactNode;
  search?: boolean;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
  searchShortcut?: string[] | false;
  showMobileToggle?: boolean;
  containerClassName?: string;
  itemClassName?: string;
  activeItemClassName?: string;
  mobileMenuClassName?: string;
  mobileItemClassName?: string;
  searchClassName?: string;
  userMenu?: React.ReactNode;
  ariaLabel?: string;
  className?: string;
}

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

const dockSurfaceStyles: Record<NonNullable<NavbarProps["surface"]>, string> = {
  glass:
    "border border-line-strong bg-elevated/80 backdrop-blur-md shadow-[0_8px_20px_-6px_rgb(0_0_0/calc(var(--nb-shadow)*0.45))]",
  solid: "ui-elevated",
  muted: "border border-line bg-inset",
};

const barSurfaceStyles: Record<NonNullable<NavbarProps["surface"]>, string> = {
  glass:
    "border border-line bg-surface/80 backdrop-blur-md shadow-[0_4px_16px_-6px_rgb(0_0_0/calc(var(--nb-shadow)*0.3))]",
  solid: "ui-surface",
  muted: "border border-line bg-inset",
};

const roundedStyles: Record<BorderRadius, string> = {
  none: "rounded-none border-x-0 border-t-0",
  lg: "rounded-lg",
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
  "3xl": "rounded-3xl",
  full: "rounded-full",
};

const renderIcon = (icon: NavItem["icon"], className: string) => {
  if (!icon) {
    return null;
  }

  if (
    typeof icon === "function" ||
    (typeof icon === "object" && icon !== null && "render" in icon)
  ) {
    const Icon = icon as React.ElementType;
    return <Icon className={className} aria-hidden="true" />;
  }

  return <span className={clsx("inline-flex", className)}>{icon as React.ReactNode}</span>;
};

const Navbar: React.FC<NavbarProps> = ({
  variant = "primary",
  surface = "glass",
  rounded,
  floating = true,
  sticky = false,
  centerItems = false,
  items,
  activeItemId,
  onItemClick,
  logo,
  startSlot,
  endSlot,
  search = false,
  searchValue,
  onSearchChange,
  searchPlaceholder = "Search...",
  searchShortcut = ["cmd", "k"],
  showMobileToggle = true,
  containerClassName = "",
  itemClassName = "",
  activeItemClassName = "",
  mobileMenuClassName = "",
  mobileItemClassName = "",
  searchClassName = "",
  userMenu,
  ariaLabel = "Primary navigation",
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [internalSearchQuery, setInternalSearchQuery] = useState("");
  const resolvedSearchQuery = searchValue ?? internalSearchQuery;
  const searchRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuId = useId();
  const indicator = useSlidingIndicator<HTMLAnchorElement>(activeItemId);
  const shortcutKey = searchShortcut
    ? searchShortcut[searchShortcut.length - 1]?.toLowerCase()
    : "";

  const handleSearchChange = (value: string) => {
    onSearchChange?.(value);

    if (searchValue === undefined) {
      setInternalSearchQuery(value);
    }
  };

  useEffect(() => {
    if (menuRef.current) {
      menuRef.current.inert = !isOpen;
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || typeof document === "undefined") {
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    const onOutsideClick = (e: MouseEvent) => {
      const nav = navRef.current;

      if (nav && !e.composedPath().includes(nav)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onOutsideClick);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onOutsideClick);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!search || !shortcutKey || typeof document === "undefined") {
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === shortcutKey) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [search, shortcutKey]);

  const renderSearch = (mobile: boolean) => (
    <label
      className={clsx(
        "group/search relative flex items-center gap-2 rounded-xl border border-line bg-inset pl-3 pr-1.5 shadow-highlight",
        "ui-interactive focus-within:border-line-strong focus-within:bg-elevated focus-within:ring-4 focus-within:ring-overlay/[0.04]",
        mobile ? "h-10 w-full" : clsx("w-[220px] lg:w-[260px]", floating ? "h-10" : "h-9"),
      )}
    >
      <Search
        className="h-4 w-4 shrink-0 text-fg-subtle group-focus-within/search:text-fg-muted"
        aria-hidden="true"
      />
      <input
        ref={mobile ? undefined : searchRef}
        type="search"
        value={resolvedSearchQuery}
        onChange={(e) => handleSearchChange(e.target.value)}
        placeholder={searchPlaceholder}
        aria-label={searchPlaceholder}
        className="min-w-0 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-fg-subtle"
      />
      {searchShortcut && !mobile && (
        <Kbd keys={searchShortcut} size="xs" className="shrink-0 !gap-0.5" />
      )}
    </label>
  );

  const bar = (
    <nav
      ref={navRef}
      aria-label={ariaLabel}
      className={clsx(
        "relative w-full",
        roundedStyles[rounded ?? (floating ? "2xl" : "none")],
        sticky && !floating && "sticky top-0 z-40",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className={clsx(
          "pointer-events-none absolute inset-0 -z-10",
          floating ? dockSurfaceStyles[surface] : barSurfaceStyles[surface],
          roundedStyles[rounded ?? (floating ? "2xl" : "none")],
        )}
      />
      <div
        className={clsx(
          "flex items-center gap-3",
          floating ? "h-14 pl-4 pr-2 sm:pl-5" : "h-14 px-3 sm:px-4",
          containerClassName,
        )}
      >
        {logo && (
          <div className="flex min-w-0 shrink items-center pr-1">
            <span className="truncate text-[15px] font-medium tracking-tight text-fg">{logo}</span>
          </div>
        )}

        {startSlot}

        {items && items.length > 0 && (
          <>
            <div
              ref={indicator.containerRef}
              className={clsx(
                "relative hidden items-center gap-1 md:flex",
                centerItems && "md:mx-auto",
              )}
            >
              <span
                aria-hidden="true"
                className={clsx(
                  "pointer-events-none absolute left-0 top-0 rounded-lg",
                  variant === "text" ? "border border-transparent" : "ui-active",
                  indicator.animate &&
                    "transition-[transform,width,height,opacity] duration-500 ease-glide",
                  indicator.rect ? "opacity-100" : "opacity-0",
                  activeItemClassName,
                )}
                style={
                  indicator.rect
                    ? {
                        transform: `translate(${indicator.rect.left}px, ${indicator.rect.top}px)`,
                        width: indicator.rect.width,
                        height: indicator.rect.height,
                      }
                    : undefined
                }
              />
              {items.map((item) => {
                const active = activeItemId === item.id;
                return (
                  <a
                    key={item.id}
                    ref={indicator.register(item.id)}
                    href={safeHref(item.href)}
                    onClick={() => onItemClick?.(item)}
                    aria-current={active ? "page" : undefined}
                    className={clsx(
                      "relative inline-flex items-center gap-2 border border-transparent text-[13px] transition-colors duration-300 ui-focus rounded-lg cursor-pointer",
                      floating ? "h-10 px-4" : "h-8 px-3",
                      active
                        ? "text-fg"
                        : "text-fg-subtle hover:bg-overlay/[0.04] hover:text-fg-soft",
                      itemClassName,
                    )}
                  >
                    {renderIcon(
                      item.icon,
                      clsx(
                        "h-3.5 w-3.5 shrink-0 transition-colors duration-300",
                        active ? accentStyles[variant] : "text-fg-subtle",
                      ),
                    )}
                    {item.label}
                  </a>
                );
              })}
            </div>
          </>
        )}

        <div className="ml-auto flex items-center gap-2">
          {search && (
            <div className={clsx("hidden md:block", searchClassName)}>{renderSearch(false)}</div>
          )}
          {userMenu && <div className="hidden md:block">{userMenu}</div>}
          {endSlot && <div className="hidden items-center gap-2 sm:flex">{endSlot}</div>}

          {showMobileToggle && (
            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              className={clsx(
                "inline-flex shrink-0 items-center justify-center rounded-[10px] text-fg-muted hover:bg-overlay/[0.06] hover:text-fg ui-interactive ui-press ui-focus md:hidden",
                isOpen && "bg-overlay/[0.06] text-fg",
                floating ? "h-10 w-10" : "h-9 w-9",
              )}
              aria-label={isOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={isOpen}
              aria-controls={menuId}
            >
              <span className="relative h-4 w-4" aria-hidden="true">
                <Menu
                  className={clsx(
                    "absolute inset-0 h-4 w-4 transition-[transform,opacity] duration-[350ms] ease-smooth",
                    isOpen ? "rotate-90 scale-75 opacity-0" : "rotate-0 scale-100 opacity-100",
                  )}
                />
                <X
                  className={clsx(
                    "absolute inset-0 h-4 w-4 transition-[transform,opacity] duration-[350ms] ease-smooth",
                    isOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-75 opacity-0",
                  )}
                />
              </span>
            </button>
          )}
        </div>
      </div>

      {showMobileToggle && (
        <div
          ref={menuRef}
          id={menuId}
          aria-hidden={!isOpen}
          className={clsx(
            "pointer-events-none absolute inset-x-0 top-full z-50 md:hidden",
            floating && "pt-2",
          )}
        >
          <div>
            <div
              className={clsx(
                "max-h-[calc(100dvh-6rem)] origin-top space-y-1 overflow-y-auto overscroll-contain p-3",
                "transition-[transform,opacity] duration-300 ease-smooth motion-reduce:transition-none",
                floating
                  ? "rounded-2xl border border-overlay/[0.08] bg-elevated/85 backdrop-blur-xl shadow-[0_8px_20px_-6px_rgb(0_0_0/calc(var(--nb-shadow)*0.45))]"
                  : "rounded-2xl border border-line bg-surface/85 backdrop-blur-xl shadow-[0_4px_16px_-6px_rgb(0_0_0/calc(var(--nb-shadow)*0.3))]",
                isOpen
                  ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                  : "pointer-events-none -translate-y-2 scale-[0.98] opacity-0",
                mobileMenuClassName,
              )}
            >
              {search && <div className="pb-2">{renderSearch(true)}</div>}
              {items && items.length > 0 && <p className="ui-caption px-3 pb-1 pt-1">Navigation</p>}
              {items?.map((item) => {
                const active = activeItemId === item.id;
                return (
                  <a
                    key={item.id}
                    href={safeHref(item.href)}
                    onClick={() => {
                      onItemClick?.(item);
                      setIsOpen(false);
                    }}
                    aria-current={active ? "page" : undefined}
                    className={clsx(
                      "flex h-10 items-center gap-3 rounded-xl border px-3 text-sm ui-interactive",
                      active
                        ? clsx("ui-active", activeItemClassName)
                        : "border-transparent text-fg-soft hover:bg-overlay/[0.03] hover:text-fg",
                      mobileItemClassName,
                    )}
                  >
                    {renderIcon(
                      item.icon,
                      clsx("h-4 w-4 shrink-0", active ? accentStyles[variant] : "text-fg-subtle"),
                    )}
                    <span className="flex-1">{item.label}</span>
                  </a>
                );
              })}
              {(userMenu || endSlot) && (
                <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-line pt-3">
                  {userMenu}
                  {endSlot && (
                    <div className="flex flex-wrap items-center gap-2 sm:hidden">{endSlot}</div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );

  if (sticky && floating) {
    return (
      <div className="pointer-events-none sticky top-0 z-40 px-4 pt-3 lg:px-6 [&>nav]:pointer-events-auto">
        {bar}
      </div>
    );
  }

  return bar;
};

export default Navbar;
