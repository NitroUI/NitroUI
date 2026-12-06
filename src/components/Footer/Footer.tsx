import React from "react";
import clsx from "../../utils/clsx";
import { ArrowUpRight } from "lucide-react";
import type { FooterLink, FooterProps } from "./Footer.types";
import { statusStyles, variantStyles } from "./Footer.variants";
import { safeHref } from "../../utils/safeHref";

const linkProps = (link: FooterLink) => ({
  href: safeHref(link.href),
  target: link.external ? "_blank" : undefined,
  rel: link.external ? "noopener noreferrer" : undefined,
});

const Footer: React.FC<FooterProps> = ({
  brand,
  description,
  sections = [],
  socials = [],
  copyright,
  bottomLinks = [],
  status,
  variant = "default",
  align = "left",
  className = "",
  children,
}) => {
  const centered = align === "center";
  const StatusTag = status?.href ? "a" : "span";

  return (
    <footer className={clsx("w-full", variantStyles[variant], className)}>
      <div
        className={clsx(
          "w-full px-6 py-8 md:px-8 md:py-10",
          variant === "minimal" && "mx-auto max-w-7xl",
        )}
      >
        <div
          className={clsx(
            "grid gap-10",
            sections.length > 0 &&
              "sm:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-[minmax(260px,1.6fr)]",
            centered ? "text-center" : "text-left",
          )}
        >
          {(brand || description || socials.length > 0 || status) && (
            <div className={clsx("flex flex-col gap-4", centered && "items-center")}>
              {brand && (
                <div className="text-[15px] font-medium tracking-tight text-fg">{brand}</div>
              )}

              {description && (
                <p className="max-w-xs text-[13px] leading-6 text-fg-muted">{description}</p>
              )}

              {status && (
                <StatusTag
                  {...(status.href ? { href: safeHref(status.href) } : {})}
                  className={clsx(
                    "inline-flex h-7 w-fit items-center gap-2 rounded-full border border-line bg-inset px-3 text-xs text-fg-soft shadow-highlight",
                    status.href && "ui-interactive hover:border-line-strong hover:text-fg",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={clsx("ui-dot", statusStyles[status.variant ?? "success"])}
                  />
                  {status.label}
                </StatusTag>
              )}

              {socials.length > 0 && (
                <div className={clsx("flex gap-2", centered && "justify-center")}>
                  {socials.map((social) => (
                    <a
                      key={social.href}
                      href={safeHref(social.href)}
                      aria-label={social.label}
                      title={social.label}
                      target={social.href.startsWith("http") ? "_blank" : undefined}
                      rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-inset text-fg-subtle shadow-highlight ui-interactive ui-focus hover:border-line-strong hover:text-fg"
                    >
                      {social.icon ?? social.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}

          {sections.map((section) => (
            <nav key={section.title} aria-label={section.title}>
              <h2 className="ui-caption">{section.title}</h2>
              <ul className="mt-3.5 space-y-1">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <a
                      {...linkProps(link)}
                      className={clsx(
                        "group/link -mx-2 inline-flex items-center gap-1 rounded-md px-2 py-1 text-[13px] text-fg-muted ui-interactive ui-focus hover:bg-overlay/[0.04] hover:text-fg",
                      )}
                    >
                      {link.label}
                      {link.external && (
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-3 w-3 text-fg-faint transition-transform duration-200 group-hover/link:-translate-y-px group-hover/link:translate-x-px group-hover/link:text-fg-muted"
                        />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {children && <div className="mt-8">{children}</div>}

        {(copyright || bottomLinks.length > 0) && (
          <div
            className={clsx(
              "mt-8 flex flex-col gap-3 border-t border-line pt-5 text-xs text-fg-subtle md:flex-row md:items-center md:justify-between",
              centered && "items-center",
            )}
          >
            {copyright && <p>{copyright}</p>}

            {bottomLinks.length > 0 && (
              <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-1 gap-y-1">
                {bottomLinks.map((link) => (
                  <a
                    key={link.href}
                    {...linkProps(link)}
                    className="rounded-md px-2 py-1 ui-interactive ui-focus hover:bg-overlay/[0.04] hover:text-fg"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            )}
          </div>
        )}
      </div>
    </footer>
  );
};

export default Footer;
