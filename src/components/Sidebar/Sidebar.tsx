import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, ChevronLeft, X, Github, Twitter, Globe, PanelLeft } from "lucide-react";
import clsx from "../../utils/clsx";
import type { NavItem, SidebarProps, NavItemBadgeProp, SidebarSocialLink } from "./Sidebar.types";
import { surfaceStyles, variantThemes } from "./Sidebar.variants";
import { safeHref } from "../../utils/safeHref";

const defaultSocialsList: SidebarSocialLink[] = [
  { label: "GitHub", href: "https://github.com", icon: Github },
  { label: "Twitter", href: "https://twitter.com", icon: Twitter },
  { label: "Website", href: "https://nitrobrain.dev", icon: Globe },
];

const BREAKPOINTS = { sm: 640, md: 768, lg: 1024, xl: 1280 } as const;

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia(query).matches,
  );
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);
  return matches;
}

const Sidebar: React.FC<SidebarProps> = ({
  sections,
  variant = "primary",
  surface = "glass",
  collapsed: controlledCollapsed,
  defaultCollapsed = false,
  onCollapseChange,
  collapsible = true,
  showCollapseButton = true,
  collapseButtonPosition = "header",
  sticky = false,
  mobileLayout = "drawer",
  mobileOpen: controlledMobileOpen,
  defaultMobileOpen = false,
  mobileBar = true,
  mobileBarClassName = "",
  navHeader,
  onMobileOpenChange,
  mobileBreakpoint = "lg",
  activeItemId,
  onItemSelect,
  expandedWidthPx = 272,
  collapsedWidthPx = 68,
  logo,
  headerSlot,
  footer,
  footerSlot,
  socials,
  showTooltips = true,
  onClose,
  className = "",
  headerClassName = "",
  navClassName = "",
  sectionClassName = "",
  sectionTitleClassName = "",
  itemClassName = "",
  activeItemClassName = "",
  childItemClassName = "",
  childActiveItemClassName = "",
  footerClassName = "",
}) => {
  const isControlled = controlledCollapsed !== undefined;
  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed);
  const belowBreakpoint = useMediaQuery(`(max-width: ${BREAKPOINTS[mobileBreakpoint] - 0.02}px)`);
  const drawerMode = mobileLayout === "drawer" && belowBreakpoint;
  const [internalMobileOpen, setInternalMobileOpen] = useState(defaultMobileOpen);
  const mobileOpen = controlledMobileOpen ?? internalMobileOpen;
  const setMobileOpen = useCallback(
    (open: boolean) => {
      if (controlledMobileOpen === undefined) {
        setInternalMobileOpen(open);
      }

      onMobileOpenChange?.(open);
    },
    [controlledMobileOpen, onMobileOpenChange],
  );
  const isCollapsed = drawerMode ? false : isControlled ? controlledCollapsed : internalCollapsed;
  const canCollapse = collapsible && !drawerMode;
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const closeDrawer = useCallback(() => setMobileOpen(false), [setMobileOpen]);

  useEffect(() => {
    if (!drawerMode) {
      return;
    }

    if (drawerRef.current) {
      drawerRef.current.inert = !mobileOpen;
    }

    if (!mobileOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    closeButtonRef.current?.focus({ preventScroll: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeDrawer();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerMode, mobileOpen, closeDrawer]);

  const [openSubmenus, setOpenSubmenus] = useState<Set<string>>(() => {
    const initial = new Set<string>();

    if (activeItemId) {
      sections.forEach((sec) => {
        sec.items.forEach((item) => {
          if (item.children?.some((child) => child.id === activeItemId)) {
            initial.add(item.id);
          }
        });
      });
    }

    return initial;
  });

  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);
  const [flyoutPos, setFlyoutPos] = useState<{ top: number; left: number } | null>(null);

  const navRef = useRef<HTMLElement>(null);
  const [fade, setFade] = useState({ top: false, bottom: false });

  const updateFade = useCallback(() => {
    const el = navRef.current;

    if (!el) {
      return;
    }

    const top = el.scrollTop > 1;
    const bottom = el.scrollTop + el.clientHeight < el.scrollHeight - 1;
    setFade((prev) => (prev.top === top && prev.bottom === bottom ? prev : { top, bottom }));
  }, []);

  useEffect(() => {
    const el = navRef.current;

    if (!el) {
      return;
    }

    updateFade();

    if (typeof ResizeObserver === "undefined") {
      return;
    }

    const observer = new ResizeObserver(updateFade);
    observer.observe(el);
    Array.from(el.children).forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, [updateFade, sections, isCollapsed, openSubmenus]);

  const fadeMask = `linear-gradient(to bottom, transparent 0, #000 ${fade.top ? 28 : 0}px, #000 calc(100% - ${fade.bottom ? 28 : 0}px), transparent 100%)`;

  const theme = useMemo(() => variantThemes[variant] || variantThemes.primary, [variant]);
  const activeSocials = socials ?? defaultSocialsList;

  const toggleCollapse = () => {
    if (!collapsible) {
      return;
    }

    const next = !isCollapsed;

    if (!isControlled) {
      setInternalCollapsed(next);
    }

    onCollapseChange?.(next);
  };

  const toggleSubmenu = (id: string) => {
    setOpenSubmenus((prev) => {
      const next = new Set(prev);

      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }

      return next;
    });
  };

  const isActive = (id?: string) => Boolean(id && id === activeItemId);

  const handleItemClick = (item: NavItem, hasChildren: boolean) => {
    if (item.disabled) {
      return;
    }

    if (hasChildren) {
      if (isCollapsed) {
        setHoveredItemId(item.id);
      } else {
        toggleSubmenu(item.id);
      }

      return;
    }

    onItemSelect?.(item.id, item);

    if (drawerMode) {
      closeDrawer();
    }

    const href = safeHref(item.href);

    if (href && typeof window !== "undefined") {
      if (item.target === "_blank") {
        window.open(href, "_blank", "noopener,noreferrer");
      } else {
        window.location.assign(href);
      }
    }
  };

  const handleChildClick = (child: NavItem) => {
    if (child.disabled) {
      return;
    }

    onItemSelect?.(child.id, child);

    if (drawerMode) {
      closeDrawer();
    }

    setHoveredItemId(null);
    const href = safeHref(child.href);

    if (href && typeof window !== "undefined") {
      if (child.target === "_blank") {
        window.open(href, "_blank", "noopener,noreferrer");
      } else {
        window.location.assign(href);
      }
    }
  };

  const renderBadge = (badgeProp?: NavItemBadgeProp, inCollapsed = false) => {
    if (badgeProp === undefined || badgeProp === null) {
      return null;
    }

    if (typeof badgeProp === "number" || typeof badgeProp === "string") {
      if (inCollapsed) {
        return (
          <span className="absolute -top-1 -right-1.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-primary px-1 text-[8px] font-medium leading-none text-primary-fg ring-2 ring-surface pointer-events-none">
            {typeof badgeProp === "number" && badgeProp > 99 ? "99+" : badgeProp}
          </span>
        );
      }

      return (
        <span
          className={clsx(
            "ml-auto inline-flex shrink-0 items-center text-[11px] tabular-nums opacity-80",
            theme.badge,
          )}
        >
          {badgeProp}
        </span>
      );
    }

    if (badgeProp.dot) {
      return (
        <span
          className={clsx(
            "ui-dot !h-1.5 !w-1.5",
            inCollapsed ? "absolute top-0.5 right-0.5" : "ml-auto",
            badgeProp.variant ? variantThemes[badgeProp.variant].indicator : theme.indicator,
          )}
        />
      );
    }

    if (badgeProp.count !== undefined) {
      if (inCollapsed) {
        return (
          <span
            className={clsx(
              "absolute -top-1 -right-1.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-elevated-2 px-1 text-[8px] leading-none ring-2 ring-surface pointer-events-none",
              badgeProp.variant ? variantThemes[badgeProp.variant].badge : theme.badge,
            )}
          >
            {badgeProp.count}
          </span>
        );
      }

      return (
        <span
          className={clsx(
            "ml-auto inline-flex shrink-0 items-center text-[11px] tabular-nums opacity-80",
            badgeProp.variant ? variantThemes[badgeProp.variant].badge : theme.badge,
          )}
        >
          {badgeProp.count}
        </span>
      );
    }

    return null;
  };

  const renderIcon = (icon: React.ElementType | React.ReactNode, active: boolean) => {
    if (!icon) {
      return null;
    }

    if (typeof icon === "function" || (typeof icon === "object" && "render" in (icon as object))) {
      const IconComponent = icon as React.ElementType;
      return (
        <IconComponent
          className={clsx(
            "h-4 w-4 shrink-0 transition-colors duration-200",
            active ? theme.iconActive : "text-fg-subtle group-hover:text-fg-soft",
          )}
        />
      );
    }

    return <span className="h-4 w-4 shrink-0 flex items-center justify-center">{icon}</span>;
  };

  const resolvedLogo = typeof logo === "function" ? logo(isCollapsed) : logo;
  const resolvedFooter = typeof footer === "function" ? footer(isCollapsed) : footer;

  const drawerWidth = `min(${expandedWidthPx}px, calc(100vw - 24px))`;

  const panel = (
    <aside
      className={clsx(
        "relative flex flex-col transition-[width,min-width] duration-[350ms] ease-smooth select-none overflow-hidden",
        "h-full text-fg",
        !drawerMode && "max-h-screen",
        surfaceStyles[surface],
        sticky && !drawerMode && "sticky top-0 z-30",
        className,
        drawerMode && "rounded-2xl border border-line shadow-float",
      )}
      style={{
        width: drawerMode
          ? drawerWidth
          : isCollapsed
            ? `${collapsedWidthPx}px`
            : `${expandedWidthPx}px`,
        minWidth: drawerMode
          ? drawerWidth
          : isCollapsed
            ? `${collapsedWidthPx}px`
            : `${expandedWidthPx}px`,
      }}
      aria-expanded={!isCollapsed}
    >
      <div
        className={clsx(
          "flex h-16 w-full items-center shrink-0 overflow-hidden px-[17px]",
          headerClassName,
        )}
      >
        <div
          className={clsx(
            "flex min-w-0 flex-1 items-center gap-2.5 overflow-hidden transition-[opacity,max-width] duration-[350ms] ease-smooth",
            isCollapsed && canCollapse && showCollapseButton && collapseButtonPosition === "header"
              ? "pointer-events-none max-w-0 opacity-0"
              : "max-w-full",
          )}
        >
          {resolvedLogo ?? (
            <div className="flex items-center gap-2.5 shrink-0">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-fg font-semibold text-sm">
                N
              </div>
              <span
                className={clsx(
                  "font-medium text-[17px] text-fg whitespace-nowrap overflow-hidden transition-[opacity,max-width] duration-[350ms] ease-smooth",
                  isCollapsed ? "opacity-0 max-w-0" : "opacity-100 max-w-xs",
                )}
              >
                NitroUI
              </span>
            </div>
          )}
          {headerSlot}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {(onClose || drawerMode) && (
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => {
                onClose?.();

                if (drawerMode) {
                  closeDrawer();
                }
              }}
              aria-label="Close sidebar"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-fg-subtle hover:bg-overlay/[0.06] hover:text-fg transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}

          {canCollapse && showCollapseButton && collapseButtonPosition === "header" && (
            <button
              type="button"
              onClick={toggleCollapse}
              aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="group/toggle inline-flex h-8 w-8 items-center justify-center rounded-lg text-fg-subtle hover:bg-overlay/[0.06] hover:text-fg transition-colors duration-150"
            >
              <ChevronLeft
                className={clsx(
                  "h-4 w-4 transition-transform duration-[350ms] ease-smooth",
                  isCollapsed ? "rotate-180" : "rotate-0",
                )}
              />
            </button>
          )}
        </div>
      </div>

      {navHeader && (
        <div
          className={clsx(
            "grid shrink-0 transition-[grid-template-rows,opacity] duration-[350ms] ease-smooth",
            isCollapsed
              ? "pointer-events-none grid-rows-[0fr] opacity-0"
              : "grid-rows-[1fr] opacity-100",
          )}
          aria-hidden={isCollapsed || undefined}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="px-3 pb-2 pt-2">{navHeader}</div>
          </div>
        </div>
      )}

      <nav
        ref={navRef}
        onScroll={updateFade}
        style={{ maskImage: fadeMask, WebkitMaskImage: fadeMask }}
        className={clsx(
          "no-scrollbar flex-1 overflow-y-auto overflow-x-hidden px-3 py-3 w-full divide-y divide-line [&>*]:py-4 [&>*:first-child]:pt-0",
          navClassName,
        )}
      >
        {sections.map((section, sIndex) => (
          <div
            key={section.title || `section-${sIndex}`}
            className={clsx("space-y-1 w-full", sectionClassName)}
          >
            {section.title && (
              <div
                className={clsx(
                  "ui-caption px-3 whitespace-nowrap overflow-hidden transition-[opacity,max-height,padding] duration-300",
                  isCollapsed ? "opacity-0 max-h-0 pb-0" : "opacity-100 max-h-8 pb-2",
                  sectionTitleClassName,
                )}
              >
                {section.title}
              </div>
            )}

            <div className="space-y-0.5 w-full">
              {section.items.map((item) => {
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const isSubOpen = openSubmenus.has(item.id);
                const isChildActive = hasChildren && item.children?.some((c) => isActive(c.id));
                const itemActive = isActive(item.id) || isChildActive;
                const isHovered = hoveredItemId === item.id;

                return (
                  <div
                    key={item.id}
                    className="relative w-full"
                    onMouseEnter={(e) => {
                      if (!isCollapsed) {
                        return;
                      }

                      const rect = e.currentTarget.getBoundingClientRect();
                      setFlyoutPos({ top: rect.top, left: rect.right });
                      setHoveredItemId(item.id);
                    }}
                    onMouseLeave={() => isCollapsed && setHoveredItemId(null)}
                  >
                    <button
                      type="button"
                      disabled={item.disabled}
                      onClick={() => handleItemClick(item, hasChildren)}
                      aria-expanded={hasChildren ? !isCollapsed && isSubOpen : undefined}
                      className={clsx(
                        "group relative flex h-10 w-full items-center rounded-xl border pl-[11px] pr-2.5 text-[14px] transition-colors duration-200 text-left overflow-hidden ui-focus",
                        item.disabled && "opacity-40 cursor-not-allowed",
                        itemActive
                          ? clsx(theme.activeItem, activeItemClassName)
                          : "border-transparent text-fg-soft/90 hover:bg-overlay/[0.03] hover:text-fg",
                        itemClassName,
                      )}
                    >
                      <div className="relative shrink-0 flex items-center justify-center h-5 w-5">
                        {renderIcon(item.icon, Boolean(itemActive))}
                        <span
                          aria-hidden={!isCollapsed}
                          className={clsx(
                            "transition-opacity duration-[350ms] ease-smooth",
                            isCollapsed ? "opacity-100" : "opacity-0",
                          )}
                        >
                          {renderBadge(item.badge, true)}
                        </span>
                      </div>

                      <span
                        className={clsx(
                          "ml-3 flex-1 truncate tracking-tight whitespace-nowrap transition-opacity duration-[350ms] ease-smooth",
                          isCollapsed ? "opacity-0" : "opacity-100",
                        )}
                      >
                        {item.label}
                      </span>

                      <span
                        className={clsx(
                          "ml-2 flex shrink-0 items-center gap-2 transition-opacity duration-[350ms] ease-smooth",
                          isCollapsed ? "opacity-0" : "opacity-100",
                        )}
                      >
                        {renderBadge(item.badge, false)}
                        {hasChildren && (
                          <ChevronDown
                            className={clsx(
                              "h-3.5 w-3.5 shrink-0 text-fg-faint transition-transform duration-200",
                              isSubOpen && "rotate-180",
                            )}
                          />
                        )}
                      </span>
                    </button>

                    {hasChildren && (
                      <div
                        className={clsx(
                          "w-full grid transition-[grid-template-rows,opacity] duration-[350ms] ease-smooth",
                          isSubOpen && !isCollapsed
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0",
                        )}
                      >
                        <div className="overflow-hidden">
                          <div className="relative ml-[21px] pl-3 my-1 space-y-0.5 border-l border-line-strong">
                            {item.children!.map((child) => {
                              const childActive = isActive(child.id);
                              return (
                                <button
                                  key={child.id}
                                  type="button"
                                  disabled={child.disabled}
                                  onClick={() => handleChildClick(child)}
                                  className={clsx(
                                    "group/child flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[13px] transition-colors duration-150 text-left",
                                    child.disabled && "opacity-40 cursor-not-allowed",
                                    childActive
                                      ? clsx(theme.activeChild, childActiveItemClassName)
                                      : "text-fg-muted hover:bg-overlay/[0.03] hover:text-fg",
                                    childItemClassName,
                                  )}
                                >
                                  {child.icon && (
                                    <span className="h-4 w-4 shrink-0 flex items-center justify-center opacity-80">
                                      {renderIcon(child.icon, childActive)}
                                    </span>
                                  )}
                                  <span className="truncate flex-1">{child.label}</span>
                                  {renderBadge(child.badge, false)}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}

                    {isCollapsed &&
                      showTooltips &&
                      isHovered &&
                      flyoutPos &&
                      typeof document !== "undefined" &&
                      createPortal(
                        <div
                          className="fixed z-50 pl-3 animate-fade-up pointer-events-auto"
                          style={{ top: flyoutPos.top, left: flyoutPos.left }}
                        >
                          <div className="ui-elevated rounded-xl p-1.5 min-w-[200px] max-w-xs">
                            <div className="flex items-center justify-between border-b border-line px-2.5 py-1.5 mb-1.5">
                              <span className="text-xs font-medium text-fg truncate">
                                {item.label}
                              </span>
                              {renderBadge(item.badge, false)}
                            </div>

                            {hasChildren ? (
                              <div className="space-y-1">
                                {item.children!.map((child) => {
                                  const childActive = isActive(child.id);
                                  return (
                                    <button
                                      key={child.id}
                                      type="button"
                                      onClick={() => handleChildClick(child)}
                                      className={clsx(
                                        "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs transition-colors text-left",
                                        childActive
                                          ? clsx(theme.activeChild, childActiveItemClassName)
                                          : "text-fg-muted hover:bg-overlay/[0.04] hover:text-fg",
                                      )}
                                    >
                                      {child.icon && (
                                        <span className="h-3.5 w-3.5 shrink-0 opacity-80">
                                          {renderIcon(child.icon, childActive)}
                                        </span>
                                      )}
                                      <span className="truncate flex-1">{child.label}</span>
                                      {renderBadge(child.badge, false)}
                                    </button>
                                  );
                                })}
                              </div>
                            ) : (
                              <div className="px-2 py-0.5 ui-caption">Click to open</div>
                            )}
                          </div>
                        </div>,
                        document.body,
                      )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {canCollapse && showCollapseButton && collapseButtonPosition === "bottom" && (
        <div className={clsx("border-t border-line w-full overflow-hidden px-3 py-3")}>
          <button
            type="button"
            onClick={toggleCollapse}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={clsx(
              "flex h-9 w-full items-center rounded-lg px-[14px] text-xs text-fg-subtle hover:bg-overlay/[0.04] hover:text-fg transition-colors overflow-hidden",
            )}
          >
            <ChevronLeft
              className={clsx(
                "h-4 w-4 shrink-0 transition-transform duration-[350ms] ease-smooth",
                isCollapsed && "rotate-180",
              )}
            />
            <span
              className={clsx(
                "ml-2.5 whitespace-nowrap transition-opacity duration-[350ms] ease-smooth",
                isCollapsed ? "opacity-0" : "opacity-100",
              )}
            >
              Collapse Sidebar
            </span>
          </button>
        </div>
      )}

      <div
        className={clsx(
          "border-t border-line px-[17px] py-3 shrink-0 bg-transparent w-full",
          footerClassName,
        )}
      >
        {resolvedFooter ?? (
          <div className={clsx("flex items-center gap-2 w-full")}>
            {activeSocials.map((social, idx) => (
              <a
                key={social.label}
                href={safeHref(social.href)}
                aria-label={social.label}
                title={social.label}
                target={social.target ?? "_blank"}
                rel="noopener noreferrer"
                className={clsx(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-inset text-fg-subtle shadow-highlight hover:border-line-strong hover:text-fg transition-colors",
                  "transition-opacity duration-[350ms] ease-smooth",
                  isCollapsed && idx > 0 ? "pointer-events-none opacity-0" : "opacity-100",
                )}
              >
                {renderIcon(social.icon, false)}
              </a>
            ))}

            <span
              className={clsx(
                "ml-auto ui-caption whitespace-nowrap transition-opacity duration-[350ms] ease-smooth",
                isCollapsed ? "opacity-0" : "opacity-100",
              )}
            >
              NitroUI
            </span>
          </div>
        )}
        {footerSlot}
      </div>
    </aside>
  );

  if (!drawerMode) {
    return panel;
  }

  const bar = mobileBar ? (
    <div
      className={clsx(
        "fixed inset-x-3 top-3 z-40 flex h-14 items-center gap-2 rounded-2xl pl-2 pr-4 text-fg",
        "border border-line-strong bg-elevated/95 shadow-float",
        mobileBarClassName,
      )}
    >
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        aria-label="Open sidebar"
        aria-expanded={mobileOpen}
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] text-fg-muted transition-colors hover:bg-overlay/[0.06] hover:text-fg ui-focus"
      >
        <PanelLeft className="h-4 w-4" />
      </button>
      <div className="flex min-w-0 flex-1 items-center overflow-hidden">
        {resolvedLogo ?? <span className="text-[15px] font-medium text-fg">NitroUI</span>}
      </div>
    </div>
  ) : null;

  const spacer = mobileBar ? <div aria-hidden="true" className="h-14 shrink-0" /> : null;

  if (typeof document === "undefined") {
    return spacer;
  }

  return (
    <>
      {spacer}
      {createPortal(
        <>
          {bar}
          <div ref={drawerRef} aria-hidden={!mobileOpen}>
            <div
              aria-hidden="true"
              onClick={closeDrawer}
              className={clsx(
                "fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 ease-smooth motion-reduce:transition-none",
                mobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Navigation"
              className={clsx(
                "fixed inset-y-3 left-3 z-[61] transition-transform duration-300 ease-smooth motion-reduce:transition-none",
                mobileOpen ? "translate-x-0" : "-translate-x-[calc(100%+24px)]",
              )}
            >
              {panel}
            </div>
          </div>
        </>,
        document.body,
      )}
    </>
  );
};

export default Sidebar;
