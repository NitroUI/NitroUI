export const navButton = (side: string) =>
  [
    "absolute top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl",
    "border border-line-strong bg-elevated/75 text-fg-soft shadow-float backdrop-blur-md",
    "opacity-0 transition-[opacity,background-color,color,transform] duration-150",
    "group-hover/carousel:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100 hover:bg-elevated-2/90 hover:text-fg active:scale-95 ui-focus",
    side,
  ].join(" ");
