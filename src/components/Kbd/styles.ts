import type React from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from "lucide-react";
import type { KbdSize, KbdVariant, KeyDefinition } from "./types";

export const KBD_KEY_MAP: Record<string, KeyDefinition> = {
  command: { symbol: "⌘", title: "Command" },
  cmd: { symbol: "⌘", title: "Command" },
  control: { symbol: "⌃", title: "Control" },
  ctrl: { symbol: "⌃", title: "Control" },
  alt: { symbol: "⌥", title: "Option / Alt" },
  option: { symbol: "⌥", title: "Option / Alt" },
  shift: { symbol: "⇧", title: "Shift" },
  enter: { symbol: "↵", title: "Enter" },
  return: { symbol: "↵", title: "Return" },
  delete: { symbol: "⌫", title: "Delete" },
  backspace: { symbol: "⌫", title: "Backspace" },
  escape: { symbol: "esc", title: "Escape" },
  esc: { symbol: "esc", title: "Escape" },
  tab: { symbol: "⇥", title: "Tab" },
  capslock: { symbol: "⇪", title: "Caps Lock" },
  caps: { symbol: "⇪", title: "Caps Lock" },
  up: { symbol: "↑", title: "Arrow Up" },
  arrowup: { symbol: "↑", title: "Arrow Up" },
  down: { symbol: "↓", title: "Arrow Down" },
  arrowdown: { symbol: "↓", title: "Arrow Down" },
  left: { symbol: "←", title: "Arrow Left" },
  arrowleft: { symbol: "←", title: "Arrow Left" },
  right: { symbol: "→", title: "Arrow Right" },
  arrowright: { symbol: "→", title: "Arrow Right" },
  pageup: { symbol: "⇞", title: "Page Up" },
  pagedown: { symbol: "⇟", title: "Page Down" },
  home: { symbol: "↖", title: "Home" },
  end: { symbol: "↘", title: "End" },
  space: { symbol: "␣", title: "Space" },
};

export const ARROW_ICONS: Record<string, React.ElementType> = {
  "↑": ArrowUp,
  "↓": ArrowDown,
  "←": ArrowLeft,
  "→": ArrowRight,
};

export const baseKbdStyles =
  "inline-flex items-center justify-center gap-0.5 whitespace-nowrap font-medium leading-none tabular-nums align-middle select-none transition-[color,background-color,border-color] duration-150";

export const variantStyles: Record<KbdVariant, string> = {
  outline: "text-fg-soft border border-line-strong border-b-2 bg-elevated",
  subtle: "text-fg-muted border border-line bg-inset",
  solid: "text-primary-fg border border-primary bg-primary",
  ghost:
    "text-fg-muted border border-transparent bg-transparent hover:bg-overlay/[0.06] hover:text-fg-soft",
};

export const sizeStyles: Record<KbdSize, string> = {
  xs: "text-[10px] h-[18px] min-w-[18px] px-1 rounded-[5px]",
  sm: "text-xs h-[22px] min-w-[22px] px-1.5 rounded-md",
  md: "text-sm h-7 min-w-7 px-2 rounded-lg",
  lg: "text-base h-9 min-w-9 px-2.5 rounded-[10px]",
};
