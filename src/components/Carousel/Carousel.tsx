import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useState, useEffect, useCallback } from "react";

const SLIDE_MS = 600;

const navButton = (side: string) =>
  [
    "absolute top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl",
    "border border-line-strong bg-elevated/75 text-fg-soft shadow-float backdrop-blur-md",
    "opacity-0 transition-[opacity,background-color,color,transform] duration-150",
    "group-hover/carousel:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100 hover:bg-elevated-2/90 hover:text-fg active:scale-95 ui-focus",
    side,
  ].join(" ");

interface CarouselProps {
  items: React.ReactNode[];
  autoSlide?: boolean;
  autoSlideInterval?: number;
  label?: string;
  className?: string;
}

const Carousel: React.FC<CarouselProps> = ({
  items,
  autoSlide = false,
  autoSlideInterval = 3000,
  label = "Carousel",
  className = "",
}) => {
  const count = items?.length ?? 0;
  const loops = count > 1;

  const [position, setPosition] = useState(0);
  const [animated, setAnimated] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const paused = isHovered || isFocused;
  const currentIndex = count ? position % count : 0;

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(query.matches);

    const handleChange = (event: MediaQueryListEvent) => setReduceMotion(event.matches);
    query.addEventListener?.("change", handleChange);

    return () => query.removeEventListener?.("change", handleChange);
  }, []);

  useEffect(() => {
    if (!loops || position !== count) {
      return;
    }

    const t = setTimeout(() => {
      setAnimated(false);
      setPosition(0);
    }, SLIDE_MS);
    return () => clearTimeout(t);
  }, [position, count, loops]);

  const goToNext = useCallback(() => {
    setAnimated(true);
    setPosition((p) => (p >= count ? p : p + 1));
  }, [count]);

  const goToPrevious = () => {
    if (position > 0) {
      setAnimated(true);
      setPosition(position - 1);
      return;
    }

    setAnimated(false);
    setPosition(count);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setAnimated(true);
        setPosition(count - 1);
      }),
    );
  };

  const goToIndex = (index: number) => {
    setAnimated(true);
    setPosition(index);
  };

  useEffect(() => {
    if (!autoSlide || !loops || paused || reduceMotion) {
      return;
    }

    const interval = setInterval(goToNext, autoSlideInterval);
    return () => clearInterval(interval);
  }, [autoSlide, autoSlideInterval, loops, paused, reduceMotion, goToNext]);

  const resolveNodeKey = (item: React.ReactNode, prefix: string) => {
    if (React.isValidElement(item) && item.key != null) {
      return `${prefix}-${String(item.key)}`;
    }

    if (typeof item === "string" || typeof item === "number") {
      return `${prefix}-${item}`;
    }

    if (typeof item === "boolean") {
      return `${prefix}-${item ? "true" : "false"}`;
    }

    if (item == null) {
      return `${prefix}-empty`;
    }

    if (Array.isArray(item)) {
      return `${prefix}-array-${item.length}`;
    }

    return `${prefix}-node`;
  };

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(event) => {
        const nextTarget = event.relatedTarget;

        if (nextTarget instanceof Node && event.currentTarget.contains(nextTarget)) {
          return;
        }

        setIsFocused(false);
      }}
      className={`group/carousel relative w-full min-w-0 max-w-3xl mx-auto ui-surface overflow-hidden [contain:inline-size] ${className}`}
    >
      <div
        className="flex"
        style={{
          transform: `translateX(-${position * 100}%)`,
          transition: animated ? `transform ${SLIDE_MS}ms cubic-bezier(0.65, 0, 0.35, 1)` : "none",
        }}
      >
        {items.map((item, index) => (
          <div
            key={resolveNodeKey(item, "slide")}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${items.length}`}
            aria-hidden={index !== currentIndex || undefined}
            inert={index !== currentIndex}
            className="w-full flex-shrink-0"
          >
            {item}
          </div>
        ))}
        {loops && (
          <div key="loop-clone" aria-hidden="true" inert className="w-full flex-shrink-0">
            {items[0]}
          </div>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        Slide {currentIndex + 1} of {count}
      </p>
      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={goToPrevious}
            aria-label="Previous slide"
            className={navButton("left-3")}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goToNext}
            aria-label="Next slide"
            className={navButton("right-3")}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <div className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 items-center gap-0">
            {items.map((item, index) => (
              <button
                type="button"
                key={resolveNodeKey(item, "dot")}
                onClick={() => goToIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={currentIndex === index ? "true" : undefined}
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full ui-focus"
              >
                <span
                  aria-hidden="true"
                  className={`h-2 rounded-full transition-[width,background-color] duration-200 ${
                    currentIndex === index
                      ? "w-5 bg-primary"
                      : "w-2.5 bg-overlay/25 hover:bg-overlay/50"
                  }`}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Carousel;
