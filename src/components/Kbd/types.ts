import type React from "react";
import type { Size } from "../../type/common";

export type KbdSize = Size | "xs";

export type KbdVariant = "outline" | "subtle" | "solid" | "ghost";

export interface KeyDefinition {
  symbol: string;
  title: string;
}

export interface KbdContextValue {
  size?: KbdSize;
  variant?: KbdVariant;
}

export type KnownKbdKey =
  | "command"
  | "cmd"
  | "control"
  | "ctrl"
  | "alt"
  | "option"
  | "shift"
  | "enter"
  | "return"
  | "delete"
  | "backspace"
  | "escape"
  | "esc"
  | "tab"
  | "capslock"
  | "caps"
  | "up"
  | "arrowup"
  | "down"
  | "arrowdown"
  | "left"
  | "arrowleft"
  | "right"
  | "arrowright"
  | "pageup"
  | "pagedown"
  | "home"
  | "end"
  | "space";

export type KbdKey = KnownKbdKey | (string & {});

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  keys?: KbdKey | KbdKey[];
  variant?: KbdVariant;
  size?: KbdSize;
  separator?: React.ReactNode;
  className?: string;
}

export interface KbdGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  size?: KbdSize;
  variant?: KbdVariant;
  separator?: React.ReactNode;
  className?: string;
}
