import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import Modal from "./Modal";

describe("Modal", () => {
  it("renders the dialog and closes on Escape", () => {
    const handleClose = vi.fn();

    render(
      React.createElement(Modal, {
        isOpen: true,
        onClose: handleClose,
        title: "Confirm action",
        children: "Modal body",
      }),
    );

    expect(screen.getByRole("dialog", { name: /confirm action/i })).toBeInTheDocument();
    fireEvent.keyDown(document, { key: "Escape" });

    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it("traps focus within the dialog", () => {
    render(
      React.createElement(Modal, {
        isOpen: true,
        onClose: vi.fn(),
        title: "Confirm action",
        footer: React.createElement("button", { type: "button" }, "Save"),
      }),
    );

    const close = screen.getByRole("button", { name: "Close modal" });
    const save = screen.getByRole("button", { name: "Save" });

    fireEvent.keyDown(close, { key: "Tab", shiftKey: true });
    expect(save).toHaveFocus();

    fireEvent.keyDown(save, { key: "Tab" });
    expect(close).toHaveFocus();
  });
});
