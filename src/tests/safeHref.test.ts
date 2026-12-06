import { describe, expect, it } from "vitest";
import { safeHref } from "../utils/safeHref";

describe("safeHref", () => {
  it("keeps normal links", () => {
    for (const href of [
      "https://nitroui.dev",
      "/docs",
      "#overview",
      "mailto:hi@example.com",
      "?q=1",
      "docs/page",
    ]) {
      expect(safeHref(href)).toBe(href);
    }
  });

  it("blocks script and data schemes", () => {
    for (const href of [
      "javascript:alert(1)",
      "JavaScript:alert(1)",
      "  javascript:alert(1)",
      "java\tscript:alert(1)",
      "java\nscript:alert(1)",
      "\u0000javascript:alert(1)",
      "vbscript:msgbox(1)",
      "data:text/html,<script>alert(1)</script>",
    ]) {
      expect(safeHref(href)).toBeUndefined();
    }
  });

  it("returns undefined for empty values", () => {
    expect(safeHref(undefined)).toBeUndefined();
    expect(safeHref(null)).toBeUndefined();
    expect(safeHref("")).toBeUndefined();
  });
});
