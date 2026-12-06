import { describe, expect, it } from "vitest";
import { clsx, type ClassValue } from "../utils/clsx";

describe("clsx", () => {
  it("returns an empty string for no input", () => {
    expect(clsx()).toBe("");
    expect(clsx(undefined, null, false, true, 0, "")).toBe("");
  });

  it("joins strings with a single space", () => {
    expect(clsx("a", "b", "c")).toBe("a b c");
  });

  it("ignores falsy values", () => {
    expect(clsx("a", null, undefined, false, "", "b")).toBe("a b");
    expect(clsx("a", 0, "b")).toBe("a b");
  });

  it("does not trim class strings", () => {
    expect(clsx("  a  ", "  b  ")).toBe("  a     b  ");
  });

  it("stringifies truthy numbers", () => {
    expect(clsx(1, 2, 3)).toBe("1 2 3");
    expect(clsx("a", 42)).toBe("a 42");
  });

  it("flattens nested arrays", () => {
    expect(clsx(["a", "b"], ["c", null, ["d", false, "e"]])).toBe("a b c d e");
  });

  it("picks object keys with truthy values", () => {
    expect(clsx({ a: true, b: false, c: 1, d: null, e: "yes" })).toBe("a c e");
  });

  it("supports mixed inputs", () => {
    expect(clsx("a", ["b", { c: true, d: false }], "e", 0, null)).toBe("a b c e");
  });

  it("does not deduplicate classes", () => {
    expect(clsx("a", "a")).toBe("a a");
  });

  it("ignores symbols and bigints", () => {
    expect(clsx("a", Symbol("x") as unknown as ClassValue, BigInt(10), "b")).toBe("a b");
  });
});
