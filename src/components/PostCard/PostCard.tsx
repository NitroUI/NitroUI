import React, { useState } from "react";
import clsx from "../../utils/clsx";
import { ArrowUpRight, Eye, ImageOff } from "lucide-react";
import formatRelativeTime from "../../utils/date/formatRelativeTime";
import type { CardProps } from "./Post.types";
import {
  imageStyles,
  orientationStyles,
  sizeStyles,
  textSizeVariant,
  variantStyles,
} from "./Post.variants";
import { formatNumber } from "../../utils/numberFormatter/formatter";

const PostCard: React.FC<CardProps> = ({
  title,
  description,
  variant = "default",
  size = "md",
  textSize = "sm",
  tags,
  views = 0,
  orientation = "horizontal",
  imageUrl,
  date = "",
  className = "",
  children,
}) => {
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const parsedDate = date ? new Date(date) : null;
  const hasDate = parsedDate !== null && !Number.isNaN(parsedDate.getTime());
  const meta = textSizeVariant[textSize];
  const showImage = failedImage !== imageUrl;

  return (
    <article
      className={clsx(
        "group relative overflow-hidden rounded-2xl text-fg transition-[border-color,background-color] duration-150",
        variantStyles[variant],
        sizeStyles[size],
        orientationStyles[orientation],
        className,
      )}
    >
      {imageUrl && (
        <div
          className={clsx(
            "relative overflow-hidden rounded-xl border border-line bg-inset",
            imageStyles[orientation],
          )}
        >
          {showImage ? (
            <img
              src={imageUrl}
              alt={title}
              loading="lazy"
              onError={() => setFailedImage(imageUrl ?? null)}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="ui-grid-bg absolute inset-0" aria-hidden="true" />
              <ImageOff className="relative h-5 w-5 text-fg-faint" aria-hidden="true" />
            </div>
          )}
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col px-3 pb-3 pt-3">
        {(hasDate || views > 0) && (
          <div className={clsx("ui-meta flex items-center justify-between gap-3", meta)}>
            {hasDate ? (
              <time
                dateTime={parsedDate.toISOString()}
                title={parsedDate.toLocaleDateString(undefined, {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              >
                {formatRelativeTime(parsedDate)}
              </time>
            ) : (
              <span />
            )}
            <span className="inline-flex shrink-0 items-center gap-1.5">
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{formatNumber(views)} views</span>
            </span>
          </div>
        )}

        <h3 className="mt-2 text-[15px] font-medium leading-snug text-fg">{title}</h3>

        {description && (
          <p className="mt-1 line-clamp-2 whitespace-pre-wrap break-words text-[13px] leading-5 text-fg-muted">
            {description}
          </p>
        )}

        {children && <div className="mt-3">{children}</div>}

        <div className="min-h-3 flex-1" aria-hidden="true" />

        <div className="flex items-end justify-between gap-3">
          <div className="flex min-w-0 flex-wrap gap-1.5">
            {tags?.map((value) => (
              <span
                key={value}
                className={clsx(
                  "inline-flex h-6 items-center rounded-md border border-line bg-inset px-2 font-medium text-fg-soft",
                  meta,
                )}
              >
                {value}
              </span>
            ))}
          </div>
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line bg-inset text-fg-subtle transition-colors duration-150 group-hover:border-line-strong group-hover:text-fg"
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
};

export default PostCard;
