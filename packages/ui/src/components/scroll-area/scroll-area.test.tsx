import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ScrollArea } from "./scroll-area.js";
import { renderWithProviders } from "../../test/utils.js";

describe("ScrollArea", () => {
  it("renders children inside the viewport with a vertical scrollbar by default", () => {
    const { container } = render(
      <ScrollArea type="always" className="h-40" aria-label="Release notes">
        <div>Long content</div>
      </ScrollArea>,
    );
    expect(screen.getByText("Long content")).toBeInTheDocument();
    expect(container.querySelector(".yl-scroll-area")).toHaveClass("yl-scroll-area", "h-40");
    expect(container.querySelector(".yl-scroll-area__viewport")).toBeInTheDocument();
    expect(container.querySelectorAll(".yl-scroll-area__scrollbar")).toHaveLength(1);
    expect(container.querySelector(".yl-scroll-area__scrollbar")).toHaveAttribute(
      "data-orientation",
      "vertical",
    );
  });

  it("supports horizontal and both orientations", () => {
    const { container, rerender } = render(
      <ScrollArea type="always" orientation="horizontal">
        <div style={{ width: 800 }}>Wide content</div>
      </ScrollArea>,
    );
    let scrollbars = container.querySelectorAll(".yl-scroll-area__scrollbar");
    expect(scrollbars).toHaveLength(1);
    expect(scrollbars[0]).toHaveAttribute("data-orientation", "horizontal");

    rerender(
      <ScrollArea type="always" orientation="both">
        <div>Both</div>
      </ScrollArea>,
    );
    scrollbars = container.querySelectorAll(".yl-scroll-area__scrollbar");
    expect(scrollbars).toHaveLength(2);
    expect(
      Array.from(scrollbars)
        .map((bar) => bar.getAttribute("data-orientation"))
        .sort(),
    ).toEqual(["horizontal", "vertical"]);
  });

  it("forwards scroll type, className and native props", () => {
    const { container } = render(
      <ScrollArea type="always" className="custom-scroll" data-testid="scroll-area">
        <div>Always visible</div>
      </ScrollArea>,
    );
    const root = screen.getByTestId("scroll-area");
    expect(root).toHaveClass("yl-scroll-area", "custom-scroll");
    expect(container.querySelector(".yl-scroll-area__scrollbar")).toHaveAttribute(
      "data-state",
      "visible",
    );
  });

  it("omits scrollbars until hovered with the default hover type", () => {
    const { container } = render(
      <ScrollArea>
        <div>Hover content</div>
      </ScrollArea>,
    );
    expect(screen.getByText("Hover content")).toBeInTheDocument();
    expect(container.querySelector(".yl-scroll-area__scrollbar")).toBeNull();
  });

  it("inherits the dark theme", () => {
    renderWithProviders(
      <ScrollArea type="always">
        <div>Dark scroll</div>
      </ScrollArea>,
      { theme: "dark" },
    );
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(screen.getByText("Dark scroll")).toBeInTheDocument();
  });
});
