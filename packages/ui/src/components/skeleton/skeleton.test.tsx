import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Skeleton } from "./skeleton.js";
import { renderWithProviders } from "../../test/utils.js";

describe("Skeleton", () => {
  it("renders hidden from assistive technology by default", () => {
    const { container } = render(<Skeleton data-testid="skeleton" />);
    const skeleton = screen.getByTestId("skeleton");
    expect(skeleton).toHaveAttribute("aria-hidden", "true");
    expect(skeleton).toHaveClass("yl-skeleton");
    expect(container.firstChild).toBe(skeleton);
  });

  it("supports className, inline styles and refs", () => {
    const ref = createRef<HTMLDivElement>();
    render(<Skeleton ref={ref} className="h-8 w-40" style={{ width: 120 }} />);
    const skeleton = ref.current;
    expect(skeleton).toHaveClass("yl-skeleton", "h-8", "w-40");
    expect(skeleton).toHaveStyle({ width: "120px" });
  });

  it("can opt out of aria-hidden when it must be announced", () => {
    render(<Skeleton aria-hidden={false} role="status" aria-label="Loading profile" />);
    expect(screen.getByRole("status", { name: "Loading profile" })).toBeInTheDocument();
  });

  it("inherits the dark theme", () => {
    renderWithProviders(<Skeleton data-testid="dark-skeleton" />, { theme: "dark" });
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(screen.getByTestId("dark-skeleton")).toBeInTheDocument();
  });
});
