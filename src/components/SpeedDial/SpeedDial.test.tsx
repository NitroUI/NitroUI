import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { Circle } from "lucide-react";
import SpeedDial from "./SpeedDial";

describe("SpeedDial", () => {
  it("closes on Escape and restores focus to its trigger", () => {
    render(
      React.createElement(SpeedDial, {
        actions: [{ id: "action", label: "New item", icon: Circle, onClick: () => undefined }],
      }),
    );

    const trigger = screen.getByRole("button", { name: "Open actions" });
    fireEvent.click(trigger);
    const action = screen.getByRole("button", { name: "New item" });
    action.focus();
    fireEvent.keyDown(action, { key: "Escape" });

    expect(trigger).toHaveFocus();
    expect(screen.queryByRole("button", { name: "New item" })).not.toBeInTheDocument();
  });
});
