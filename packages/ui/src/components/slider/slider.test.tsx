import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Slider } from "./slider.js";
import { renderWithProviders } from "../../test/utils.js";

describe("Slider", () => {
  it("renders a labeled thumb with its initial value", () => {
    render(<Slider aria-label="Volume" defaultValue={[40]} />);
    const thumb = screen.getByRole("slider", { name: "Volume" });
    expect(thumb).toHaveAttribute("aria-valuenow", "40");
    expect(thumb).toHaveAttribute("aria-valuemin", "0");
    expect(thumb).toHaveAttribute("aria-valuemax", "100");
    expect(thumb.closest(".yl-slider")).toHaveClass("yl-slider--md");
  });

  it("changes value with the keyboard and reports changes", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Slider aria-label="Volume" defaultValue={[40]} onValueChange={onValueChange} />);
    const thumb = screen.getByRole("slider", { name: "Volume" });
    await user.tab();
    expect(thumb).toHaveFocus();
    await user.keyboard("{ArrowRight}");
    expect(thumb).toHaveAttribute("aria-valuenow", "41");
    expect(onValueChange).toHaveBeenLastCalledWith([41]);
    await user.keyboard("{End}");
    expect(thumb).toHaveAttribute("aria-valuenow", "100");
    await user.keyboard("{Home}");
    expect(thumb).toHaveAttribute("aria-valuenow", "0");
  });

  it("supports controlled usage", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Slider aria-label="Volume" value={[25]} min={0} max={50} step={5} onValueChange={onValueChange} />,
    );
    const thumb = screen.getByRole("slider", { name: "Volume" });
    await user.tab();
    await user.keyboard("{ArrowRight}");
    expect(onValueChange).toHaveBeenCalledWith([30]);
    expect(thumb).toHaveAttribute("aria-valuenow", "25");
    await user.keyboard("{PageUp}");
    expect(onValueChange).toHaveBeenLastCalledWith([50]);
    await user.keyboard("{PageDown}");
    expect(onValueChange).toHaveBeenLastCalledWith([0]);
  });

  it("supports a range with labeled thumbs", () => {
    render(
      <Slider
        aria-label="Price"
        defaultValue={[20, 60]}
        min={0}
        max={100}
        thumbLabels={["Minimum price", "Maximum price"]}
      />,
    );
    const min = screen.getByRole("slider", { name: "Minimum price" });
    const max = screen.getByRole("slider", { name: "Maximum price" });
    expect(min).toHaveAttribute("aria-valuenow", "20");
    expect(max).toHaveAttribute("aria-valuenow", "60");
  });

  it("falls back to derived thumb labels when none are provided", () => {
    render(<Slider aria-label="Budget" defaultValue={[20, 60]} />);
    expect(screen.getByRole("slider", { name: "Budget minimum" })).toBeInTheDocument();
    expect(screen.getByRole("slider", { name: "Budget maximum" })).toBeInTheDocument();
  });

  it("does not change when disabled", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Slider aria-label="Volume" defaultValue={[40]} disabled onValueChange={onValueChange} />,
    );
    const thumb = screen.getByRole("slider", { name: "Volume" });
    const root = thumb.closest(".yl-slider");
    expect(root).toHaveAttribute("data-disabled");
    expect(root).toHaveAttribute("aria-disabled", "true");
    thumb.focus();
    await user.keyboard("{ArrowRight}");
    expect(onValueChange).not.toHaveBeenCalled();
    expect(thumb).toHaveAttribute("aria-valuenow", "40");
  });

  it("supports vertical orientation, sizes, custom classes and dark theme", () => {
    renderWithProviders(
      <Slider
        aria-label="Opacity"
        defaultValue={[50]}
        orientation="vertical"
        size="sm"
        className="custom-slider"
      />,
      { theme: "dark" },
    );
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    const thumb = screen.getByRole("slider", { name: "Opacity" });
    expect(thumb.closest(".yl-slider")).toHaveClass("yl-slider--sm", "custom-slider");
    expect(thumb.closest(".yl-slider")).toHaveAttribute("data-orientation", "vertical");
  });
});
