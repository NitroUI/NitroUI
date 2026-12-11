import type { Sizes } from "./types";

export const baseStyles = [
  "group/btn inline-flex select-none items-center justify-center gap-2 overflow-hidden whitespace-nowrap font-medium tracking-tight",
  "ui-interactive ui-press ui-focus [&_svg]:h-4 [&_svg]:w-4 [&_svg]:shrink-0",
  "disabled:pointer-events-none disabled:opacity-40 disabled:shadow-none",
].join(" ");

export const sizes: Sizes = {
  sm: "h-8 rounded-lg px-3 text-[13px]",
  md: "h-10 rounded-xl px-4 text-sm",
  lg: "h-12 rounded-xl px-5 text-[15px]",
};
