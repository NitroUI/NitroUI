import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Popover from "./Popover";

describe("Popover", () => {
  it("closes on outside pointer input and Escape, restoring trigger focus on Escape", () => {
    render(
      <Popover>
        <Popover.Trigger>
          <button type="button">Open popover</button>
        </Popover.Trigger>
        <Popover.Content>Popover content</Popover.Content>
      </Popover>,
    );

    const trigger = screen.getByRole("button", { name: "Open popover" });
    fireEvent.click(trigger);
    expect(screen.getByRole("dialog", { name: "Popover" })).toBeInTheDocument();

    fireEvent.mouseDown(screen.getByText("Popover content"));
    expect(screen.getByRole("dialog", { name: "Popover" })).toBeInTheDocument();

    fireEvent.mouseDown(document.body);
    expect(screen.queryByRole("dialog", { name: "Popover" })).not.toBeInTheDocument();

    fireEvent.click(trigger);
    fireEvent.keyDown(document, { key: "Escape" });

    expect(screen.queryByRole("dialog", { name: "Popover" })).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });
});
