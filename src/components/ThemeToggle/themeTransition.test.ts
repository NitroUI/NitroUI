import { afterEach, describe, expect, it, vi } from "vitest";
import { startThemeTransition } from "../../utils/themeTransition";

interface MockViewTransition {
  ready: Promise<void>;
  finished: Promise<void>;
  updateCallbackDone: Promise<void>;
  skipTransition: () => void;
}

function mockViewTransitionApi() {
  const startViewTransition = vi.fn((callback: () => void): MockViewTransition => {
    callback();
    return {
      ready: new Promise<void>(() => undefined),
      finished: Promise.resolve(),
      updateCallbackDone: Promise.resolve(),
      skipTransition: vi.fn(),
    };
  });

  Object.defineProperty(document, "startViewTransition", {
    configurable: true,
    value: startViewTransition,
  });

  return startViewTransition;
}

describe("startThemeTransition", () => {
  afterEach(() => {
    Reflect.deleteProperty(document, "startViewTransition");
    Reflect.deleteProperty(window, "matchMedia");
    document.getElementById("nb-theme-transition-styles")?.remove();
    document.documentElement.removeAttribute("style");
  });

  it("applies the theme immediately when the View Transition API is unavailable", () => {
    const apply = vi.fn();

    startThemeTransition(apply);

    expect(apply).toHaveBeenCalledTimes(1);
  });

  it("applies the theme inside the view transition and positions the circle at the origin", () => {
    const startViewTransition = mockViewTransitionApi();
    const apply = vi.fn();

    startThemeTransition(apply, { origin: { x: 120, y: 80 }, duration: 400 });

    expect(startViewTransition).toHaveBeenCalledTimes(1);
    expect(apply).toHaveBeenCalledTimes(1);

    const rootStyle = document.documentElement.style;
    expect(rootStyle.getPropertyValue("--nb-theme-transition-x")).toBe("120px");
    expect(rootStyle.getPropertyValue("--nb-theme-transition-y")).toBe("80px");
    expect(rootStyle.getPropertyValue("--nb-theme-transition-duration")).toBe("400ms");
    expect(document.getElementById("nb-theme-transition-styles")).toBeInTheDocument();
  });

  it("skips the transition when the user prefers reduced motion", () => {
    const startViewTransition = mockViewTransitionApi();
    const apply = vi.fn();

    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: vi.fn().mockReturnValue({ matches: true }),
    });

    startThemeTransition(apply, { origin: { x: 10, y: 10 } });

    expect(startViewTransition).not.toHaveBeenCalled();
    expect(apply).toHaveBeenCalledTimes(1);
  });
});
