import { flushSync } from "react-dom";

interface ViewTransitionLike {
  readonly ready: Promise<void>;
  readonly finished: Promise<void>;
  readonly updateCallbackDone: Promise<void>;
  skipTransition: () => void;
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void | Promise<void>) => ViewTransitionLike;
};

export interface ThemeTransitionOrigin {
  x: number;
  y: number;
}

export interface ThemeTransitionOptions {
  duration?: number;
  origin?: ThemeTransitionOrigin;
}

const STYLE_ID = "nb-theme-transition-styles";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const TRANSITION_STYLES = `
::view-transition-old(root) {
  animation: none;
  mix-blend-mode: normal;
}

::view-transition-new(root) {
  animation: nb-theme-reveal var(--nb-theme-transition-duration, 800ms) cubic-bezier(0.65, 0, 0.35, 1) both;
  mix-blend-mode: normal;
  will-change: clip-path;
}

@keyframes nb-theme-reveal {
  from {
    clip-path: circle(0px at var(--nb-theme-transition-x) var(--nb-theme-transition-y));
  }
  to {
    clip-path: circle(var(--nb-theme-transition-radius) at var(--nb-theme-transition-x) var(--nb-theme-transition-y));
  }
}
`;

let latestRun = 0;

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia(REDUCED_MOTION_QUERY).matches
  );
}

function ensureTransitionStyles() {
  if (document.getElementById(STYLE_ID)) {
    return;
  }

  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = TRANSITION_STYLES;
  document.head.appendChild(style);
}

function clearTransition(root: HTMLElement) {
  root.style.removeProperty("--nb-theme-transition-x");
  root.style.removeProperty("--nb-theme-transition-y");
  root.style.removeProperty("--nb-theme-transition-radius");
  root.style.removeProperty("--nb-theme-transition-duration");
  document.getElementById(STYLE_ID)?.remove();
}

export function startThemeTransition(
  applyTheme: () => void,
  { duration = 800, origin }: ThemeTransitionOptions = {},
) {
  const doc = typeof document !== "undefined" ? (document as ViewTransitionDocument) : null;

  if (!doc?.startViewTransition || prefersReducedMotion()) {
    applyTheme();
    return;
  }

  const root = doc.documentElement;
  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? window.innerHeight / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  ensureTransitionStyles();

  root.style.setProperty("--nb-theme-transition-x", `${x}px`);
  root.style.setProperty("--nb-theme-transition-y", `${y}px`);
  root.style.setProperty("--nb-theme-transition-radius", `${radius + 2}px`);
  root.style.setProperty("--nb-theme-transition-duration", `${duration}ms`);

  const run = ++latestRun;
  let applied = false;

  const applyOnce = () => {
    if (!applied) {
      applied = true;
      applyTheme();
    }
  };

  try {
    const transition = doc.startViewTransition(() => {
      flushSync(applyOnce);
    });

    transition.finished
      .finally(() => {
        if (run === latestRun) {
          clearTransition(root);
        }
      })
      .catch(() => undefined);
  } catch {
    clearTransition(root);
    applyOnce();
  }
}
