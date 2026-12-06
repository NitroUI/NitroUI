import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import Drawer from "./Drawer";

describe("Drawer", () => {
  it("toggles the drawer open state", () => {
    render(React.createElement(Drawer, { ariaLabel: "Main drawer", children: "Drawer content" }));

    const toggle = screen.getByRole("button", { name: /main drawer/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggle);

    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("dialog", { name: /main drawer/i })).toBeInTheDocument();
    expect(screen.getByText("Drawer content")).toBeInTheDocument();
  });

  it("closes on Escape and restores focus to the trigger", () => {
    render(React.createElement(Drawer, { ariaLabel: "Main drawer", children: "Drawer content" }));

    const trigger = screen.getByRole("button", { name: /main drawer/i });
    fireEvent.click(trigger);
    fireEvent.keyDown(document, { key: "Escape" });

    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveFocus();
  });
});
