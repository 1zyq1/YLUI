import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Progress } from "./progress.js";
import { renderWithProviders } from "../../test/utils.js";

describe("Progress", () => {
  it("renders a determinate progress bar", () => {
    const { container } = render(<Progress value={40} aria-label="Upload progress" />);
    const progress = screen.getByRole("progressbar", { name: "Upload progress" });
    expect(progress).toHaveClass("yl-progress", "yl-progress--md");
    expect(progress).toHaveAttribute("aria-valuenow", "40");
    expect(progress).toHaveAttribute("aria-valuemax", "100");
    expect(progress).toHaveAttribute("data-state", "loading");
    expect(progress).toHaveAccessibleName("Upload progress");
    const indicator = container.querySelector(".yl-progress__indicator");
    expect(indicator).toHaveStyle({ transform: "translateX(-60%)" });
    expect(indicator).toHaveAttribute("data-value", "40");
  });

  it("clamps values to the 0–100 range", () => {
    const { rerender } = render(<Progress value={150} aria-label="Clamped high" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
    rerender(<Progress value={-20} aria-label="Clamped low" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
  });

  it("supports the indeterminate state when value is omitted or null", () => {
    const { rerender } = render(<Progress aria-label="Loading" />);
    const progress = screen.getByRole("progressbar");
    expect(progress).toHaveAttribute("data-state", "indeterminate");
    expect(progress).not.toHaveAttribute("aria-valuenow");
    rerender(<Progress value={null} aria-label="Loading" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("data-state", "indeterminate");
  });

  it("supports small size, custom className and refs", () => {
    const { container } = render(
      <Progress value={70} size="sm" className="custom-progress" aria-label="Storage" />,
    );
    const progress = screen.getByRole("progressbar");
    expect(progress).toHaveClass("yl-progress--sm", "custom-progress");
    expect(container.firstChild).toBe(progress);
  });

  it("completes at 100", () => {
    const { container } = render(<Progress value={100} aria-label="Done" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
    expect(container.querySelector(".yl-progress__indicator")).toHaveStyle({
      transform: "translateX(-0%)",
    });
  });

  it("inherits the dark theme", () => {
    renderWithProviders(<Progress value={30} aria-label="Dark progress" />, { theme: "dark" });
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });
});
