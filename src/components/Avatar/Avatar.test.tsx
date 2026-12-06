import React from "react";
import { render, screen } from "@testing-library/react";
import { Avatar } from "./Avatar";

describe("Avatar", () => {
  it("uses the supplied name as its accessible name", () => {
    render(React.createElement(Avatar, { name: "Jane Doe" }));

    expect(screen.getByRole("img", { name: "Jane Doe" })).toBeInTheDocument();
  });

  it("hides an unnamed avatar from assistive technology", () => {
    const { container } = render(React.createElement(Avatar));
    const avatar = container.firstElementChild;

    expect(avatar).toHaveAttribute("aria-hidden", "true");
    expect(avatar).not.toHaveAttribute("aria-label");
  });
});
