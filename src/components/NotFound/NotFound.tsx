import React, { useCallback, useEffect } from "react";
import clsx from "../../utils/clsx";
import { ArrowLeft, ArrowUpRight, Home } from "lucide-react";
import { safeHref } from "../../utils/safeHref";
import { Button } from "../Button";
import { Kbd } from "../Kbd";
import { useTheme } from "../ThemeToggle";

export interface NotFoundLink {
  label: string;
  href?: string;
  description?: string;
  onClick?: () => void;
}

export interface NotFoundProps {
  code?: string;
  title?: string;
  description?: string;
  path?: string;
  showPath?: boolean;
  homeLabel?: string;
  homeHref?: string;
  onHome?: () => void;
  backLabel?: string;
  onBack?: () => void;
  showBack?: boolean;
  links?: NotFoundLink[];
  actions?: React.ReactNode;
  fullScreen?: boolean;
  className?: string;
}

export const NotFound: React.FC<NotFoundProps> = ({
  code = "404",
  title = "Page not found",
  description = "The page you are looking for does not exist, was moved, or the URL was mistyped.",
  path,
  showPath = true,
  homeLabel = "Back to home",
  homeHref = "/",
  onHome,
  backLabel = "Go back",
  onBack,
  showBack = true,
  links,
  actions,
  fullScreen = true,
  className = "",
}) => {
  useTheme();

  const resolvedPath =
    path ?? (showPath && typeof window !== "undefined" ? window.location.pathname : undefined);
  const safeHome = safeHref(homeHref) ?? "/";

  const handleHome = () => {
    if (onHome) {
      onHome();
      return;
    }

    if (typeof window !== "undefined") {
      window.location.assign(safeHome);
    }
  };

  const handleBack = useCallback(() => {
    if (onBack) {
      onBack();
      return;
    }

    if (typeof window !== "undefined") {
      window.history.back();
    }
  }, [onBack]);

  useEffect(() => {
    if (!showBack) {
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleBack();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showBack, handleBack]);

  const digits = Array.from(code);

  return (
    <main
      className={clsx(
        "relative flex w-full flex-col justify-between overflow-hidden bg-canvas px-6 py-8 text-fg",
        fullScreen ? "min-h-dvh" : "min-h-[540px] rounded-2xl border border-line",
        className,
      )}
    >
      <section className="relative mx-auto my-auto flex w-full max-w-2xl flex-col items-center py-12 text-center">
        <div
          aria-label={`Error ${code}`}
          className="select-none text-[clamp(4.75rem,15vw,9rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums"
        >
          {digits.map((char, idx) => (
            <span
              key={`${char}-${idx}`}
              className={idx === Math.floor(digits.length / 2) ? "text-primary" : "text-fg"}
            >
              {char}
            </span>
          ))}
        </div>

        {showPath && resolvedPath && (
          <div className="mt-5 inline-flex max-w-full items-center gap-2 rounded-lg border border-line bg-inset px-3 py-1.5 text-xs">
            <span className="shrink-0 font-semibold text-primary">GET</span>
            <span className="truncate text-fg-soft" title={resolvedPath}>
              {resolvedPath}
            </span>
          </div>
        )}

        <h1 className="mt-6 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">{title}</h1>

        {description && (
          <p className="mt-2.5 max-w-md text-sm leading-relaxed text-fg-muted sm:text-base">
            {description}
          </p>
        )}

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {actions ?? (
            <>
              <Button variant="primary" size="md" onClick={handleHome}>
                <Home />
                <span>{homeLabel}</span>
              </Button>
              {showBack && (
                <Button variant="white" size="md" onClick={handleBack}>
                  <ArrowLeft />
                  <span>{backLabel}</span>
                </Button>
              )}
            </>
          )}
        </div>

        {links && links.length > 0 && (
          <nav
            aria-label="Suggested destinations"
            className="ui-surface mt-10 grid w-full divide-y divide-line overflow-hidden text-left sm:grid-cols-2 sm:divide-x sm:divide-y-0"
          >
            {links.map((link, idx) => {
              const href = safeHref(link.href);
              const content = (
                <>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-sm font-medium text-fg group-hover:text-primary transition-colors">
                      <span className="truncate">{link.label}</span>
                    </div>
                    {link.description && (
                      <p className="mt-0.5 truncate text-xs text-fg-muted">{link.description}</p>
                    )}
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-fg-subtle transition-colors duration-150 group-hover:text-primary" />
                </>
              );

              const itemClass = clsx(
                "group flex items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-overlay/[0.03] ui-focus",
                idx >= 2 && "sm:border-t sm:border-line",
                idx % 2 === 0 && "sm:border-l-0",
              );

              if (href && !link.onClick) {
                return (
                  <a key={link.label} href={href} className={itemClass}>
                    {content}
                  </a>
                );
              }

              return (
                <button
                  key={link.label}
                  type="button"
                  onClick={link.onClick}
                  className={clsx(itemClass, "w-full text-left")}
                >
                  {content}
                </button>
              );
            })}
          </nav>
        )}
      </section>

      <footer className="relative mx-auto flex w-full max-w-3xl items-center justify-center">
        {showBack && (
          <div className="inline-flex items-center gap-2 ui-caption">
            <Kbd size="xs">Esc</Kbd>
            <span>{backLabel}</span>
          </div>
        )}
      </footer>
    </main>
  );
};

export default NotFound;
