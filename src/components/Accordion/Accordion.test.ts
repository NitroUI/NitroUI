import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import Accordion from "./Accordion";

describe("Accordion", () => {
  it("toggles content visibility", () => {
    render(
      React.createElement(Accordion, {
        items: [{ id: "details", header: "Details", content: "Accordion body" }],
      }),
    );

    const toggle = screen.getByRole("button", { name: /details/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggle);

    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Accordion body")).toBeInTheDocument();
    expect(screen.getByRole("region", { name: /details/i })).toBeInTheDocument();
  });

  it("keeps multiple sections open when allowMultiple is enabled", () => {
    render(
      React.createElement(Accordion, {
        allowMultiple: true,
        items: [
          { id: "one", header: "One", content: "First body" },
          { id: "two", header: "Two", content: "Second body" },
        ],
      }),
    );

    fireEvent.click(screen.getByRole("button", { name: /one/i }));
    fireEvent.click(screen.getByRole("button", { name: /two/i }));

    expect(screen.getByRole("button", { name: /one/i })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: /two/i })).toHaveAttribute("aria-expanded", "true");
  });
});
