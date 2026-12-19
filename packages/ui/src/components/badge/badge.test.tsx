import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Badge, badgeVariants } from "./badge.js";
import { renderWithProviders } from "../../test/utils.js";

describe("Badge", () => {
  it("renders its content with default variant and size", () => {
    render(<Badge>Beta</Badge>);
    const badge = screen.getByText("Beta");
    expect(badge.tagName).toBe("SPAN");
    expect(badge).toHaveClass("yl-badge", "yl-badge--secondary", "yl-badge--md");
  });

  it("supports variants, sizes, custom className and refs", () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Badge ref={ref} variant="success" size="sm" className="custom">
        Active
      </Badge>,
    );
    const badge = screen.getByText("Active");
    expect(badge).toHaveClass("yl-badge--success", "yl-badge--sm", "custom");
    expect(ref.current).toBe(badge);
    expect(badgeVariants({ variant: "destructive" })).toContain("yl-badge--destructive");
  });

  it("forwards arbitrary HTML attributes", () => {
    render(
      <Badge variant="warning" title="Needs attention" data-testid="warning">
        3 warnings
      </Badge>,
    );
    expect(screen.getByTestId("warning")).toHaveAttribute("title", "Needs attention");
  });

  it("inherits the dark theme", () => {
    renderWithProviders(<Badge variant="primary">Dark</Badge>, { theme: "dark" });
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(screen.getByText("Dark")).toBeInTheDocument();
  });
});
