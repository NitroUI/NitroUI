import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import Select from "./Select";

describe("Select", () => {
  it("shows the default option and allows selection changes", () => {
    const handleSelect = vi.fn();

    render(
      React.createElement(Select, {
        options: [
          { id: "basic", label: "Basic" },
          { id: "pro", label: "Pro" },
        ],
        defaultOptionId: "basic",
        onOptionSelect: handleSelect,
      }),
    );

    fireEvent.click(screen.getByRole("button", { name: /basic/i }));
    fireEvent.click(screen.getByRole("option", { name: "Pro" }));

    expect(handleSelect).toHaveBeenCalledWith("pro");
    expect(screen.getByRole("button", { name: /pro/i })).toBeInTheDocument();
  });

  it("returns focus to the trigger when Escape closes the listbox", () => {
    render(
      React.createElement(Select, {
        options: [{ id: "basic", label: "Basic" }],
      }),
    );

    const trigger = screen.getByRole("button", { name: "Basic" });
    fireEvent.click(trigger);
    fireEvent.keyDown(screen.getByRole("option", { name: "Basic" }), { key: "Escape" });

    expect(trigger).toHaveFocus();
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("moves focus through options with arrow keys", () => {
    const handleSelect = vi.fn();

    render(
      React.createElement(Select, {
        options: [
          { id: "basic", label: "Basic" },
          { id: "pro", label: "Pro" },
        ],
        defaultOptionId: "basic",
        onOptionSelect: handleSelect,
      }),
    );

    fireEvent.keyDown(screen.getByRole("button", { name: "Basic" }), { key: "ArrowDown" });
    const basic = screen.getByRole("option", { name: "Basic" });
    fireEvent.keyDown(basic, { key: "ArrowDown" });

    const pro = screen.getByRole("option", { name: "Pro" });
    expect(pro).toHaveFocus();
    expect(pro).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("button", { name: "Pro" })).toBeInTheDocument();
    expect(handleSelect).toHaveBeenLastCalledWith("pro");
  });

  it("wraps arrow navigation and selects the focused option with Enter", () => {
    const handleSelect = vi.fn();

    render(
      React.createElement(Select, {
        options: [
          { id: "basic", label: "Basic" },
          { id: "pro", label: "Pro" },
        ],
        defaultOptionId: "basic",
        onOptionSelect: handleSelect,
      }),
    );

    const trigger = screen.getByRole("button", { name: "Basic" });
    fireEvent.keyDown(trigger, { key: "ArrowUp" });
    const basic = screen.getByRole("option", { name: "Basic" });
    const pro = screen.getByRole("option", { name: "Pro" });

    expect(basic).toHaveFocus();
    fireEvent.keyDown(basic, { key: "ArrowUp" });
    expect(pro).toHaveFocus();
    fireEvent.keyDown(pro, { key: "Enter" });

    expect(handleSelect).toHaveBeenCalledWith("pro");
    expect(trigger).toHaveFocus();
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("opens on typeahead and focuses a matching option", () => {
    render(
      React.createElement(Select, {
        options: [
          { id: "basic", label: "Basic" },
          { id: "pro", label: "Pro" },
        ],
        defaultOptionId: "basic",
      }),
    );

    fireEvent.keyDown(screen.getByRole("button", { name: "Basic" }), { key: "p" });

    expect(screen.getByRole("option", { name: "Pro" })).toHaveFocus();
    expect(screen.getByRole("option", { name: "Pro" })).toHaveAttribute("aria-selected", "true");
  });
});
