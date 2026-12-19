import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Separator } from "./separator.js";
import { renderWithProviders } from "../../test/utils.js";

describe("Separator", () => {
  it("is decorative by default and renders horizontally", () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(<Separator ref={ref} data-testid="separator" />);
    const separator = container.querySelector(".yl-separator");
    expect(separator).toHaveAttribute("data-orientation", "horizontal");
    expect(screen.queryByRole("separator")).not.toBeInTheDocument();
    expect(ref.current).toBe(separator);
  });

  it("exposes semantic separator role when decorative is false", () => {
    render(<Separator decorative={false} orientation="vertical" className="custom" />);
    const separator = screen.getByRole("separator");
    expect(separator).toHaveAttribute("aria-orientation", "vertical");
    expect(separator).toHaveClass("yl-separator", "custom");
  });

  it("inherits the dark theme", () => {
    renderWithProviders(<Separator decorative={false} />, { theme: "dark" });
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(screen.getByRole("separator")).toBeInTheDocument();
  });
});
