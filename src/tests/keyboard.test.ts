import { describe, expect, it } from "vitest";
import { getNextRovingIndex } from "../utils/keyboard";

describe("getNextRovingIndex", () => {
  it("wraps arrow navigation and supports Home and End", () => {
    expect(getNextRovingIndex("ArrowRight", 2, 3)).toBe(0);
    expect(getNextRovingIndex("ArrowLeft", 0, 3)).toBe(2);
    expect(getNextRovingIndex("Home", 1, 3)).toBe(0);
    expect(getNextRovingIndex("End", 1, 3)).toBe(2);
  });

  it("returns null for unrelated keys and empty groups", () => {
    expect(getNextRovingIndex("Enter", 0, 3)).toBeNull();
    expect(getNextRovingIndex("ArrowRight", 0, 0)).toBeNull();
  });
});
