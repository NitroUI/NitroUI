import type React from "react";

export interface CarouselProps {
  items: React.ReactNode[];
  autoSlide?: boolean;
  autoSlideInterval?: number;
  label?: string;
  className?: string;
}
