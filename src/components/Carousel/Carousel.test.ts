import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import Carousel from "./Carousel";

describe("Carousel", () => {
  it("navigates between slides", () => {
    const { container } = render(
      React.createElement(Carousel, {
        items: [
          React.createElement("div", { key: "one" }, "Slide one"),
          React.createElement("div", { key: "two" }, "Slide two"),
        ],
      }),
    );

    const track = container.firstElementChild?.firstElementChild as HTMLElement | null;
    expect(track).toHaveStyle({ transform: "translateX(-0%)" });
    fireEvent.click(screen.getByRole("button", { name: /next slide/i }));
    expect(track).toHaveStyle({ transform: "translateX(-100%)" });
  });

  it("keeps auto-slide paused while focus remains inside the carousel", () => {
    vi.useFakeTimers({ toFake: ["setInterval", "clearInterval", "setTimeout", "clearTimeout"] });
    render(
      React.createElement(Carousel, {
        items: ["one", "two"].map((key) => React.createElement("div", { key }, key)),
        autoSlide: true,
        autoSlideInterval: 1000,
      }),
    );

    const carousel = screen.getByRole("region", { name: "Carousel" });
    const next = screen.getByRole("button", { name: "Next slide" });
    const previous = screen.getByRole("button", { name: "Previous slide" });

    fireEvent.focus(next);
    act(() => vi.advanceTimersByTime(1000));
    fireEvent.focus(previous);
    fireEvent.mouseEnter(carousel);
    fireEvent.mouseLeave(carousel);
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByText("Slide 1 of 2")).toBeInTheDocument();

    fireEvent.blur(previous, { relatedTarget: document.body });
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByText("Slide 2 of 2")).toBeInTheDocument();
    vi.useRealTimers();
  });

  const renderThree = () =>
    render(
      React.createElement(Carousel, {
        items: ["one", "two", "three"].map((k) => React.createElement("div", { key: k }, k)),
      }),
    );

  it("loops forward from the last slide to the first without rewinding", () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "requestAnimationFrame"] });
    const { container } = renderThree();
    const track = container.firstElementChild?.firstElementChild as HTMLElement;
    const next = screen.getByRole("button", { name: /next slide/i });

    fireEvent.click(next);
    fireEvent.click(next);
    fireEvent.click(next);
    expect(track).toHaveStyle({ transform: "translateX(-300%)" });
    expect(track.style.transition).not.toBe("none");

    act(() => vi.advanceTimersByTime(600));
    expect(track).toHaveStyle({ transform: "translateX(-0%)" });
    expect(track.style.transition).toBe("none");
    expect(
      screen.getByRole("button", { name: "Go to slide 1" }).querySelector("span")?.className,
    ).toContain("w-5");
    vi.useRealTimers();
  });

  it("loops backward from the first slide to the last", () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "requestAnimationFrame"] });
    const { container } = renderThree();
    const track = container.firstElementChild?.firstElementChild as HTMLElement;

    fireEvent.click(screen.getByRole("button", { name: /previous slide/i }));
    expect(track).toHaveStyle({ transform: "translateX(-300%)" });
    act(() => vi.advanceTimersByTime(40));
    expect(track).toHaveStyle({ transform: "translateX(-200%)" });
    expect(
      screen.getByRole("button", { name: "Go to slide 3" }).querySelector("span")?.className,
    ).toContain("w-5");
    vi.useRealTimers();
  });
});
