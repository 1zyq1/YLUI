import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Switch } from "./switch.js";
import { renderWithProviders } from "../../test/utils.js";

describe("Switch", () => {
  it("toggles uncontrolled state", async () => {
    const user = userEvent.setup();
    render(<Switch aria-label="Notifications" />);
    const control = screen.getByRole("switch", { name: "Notifications" });
    expect(control).toHaveAttribute("aria-checked", "false");
    await user.click(control);
    expect(control).toHaveAttribute("aria-checked", "true");
    expect(control).toHaveAttribute("data-state", "checked");
  });

  it("supports controlled usage", async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(<Switch aria-label="Controlled" checked={false} onCheckedChange={onCheckedChange} />);
    const control = screen.getByRole("switch", { name: "Controlled" });
    await user.click(control);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(control).toHaveAttribute("aria-checked", "false");
  });

  it("applies sizes, className and refs", () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Switch ref={ref} aria-label="Small" size="sm" className="custom" defaultChecked />);
    const control = screen.getByRole("switch", { name: "Small" });
    expect(control).toHaveClass("yl-switch", "yl-switch--sm", "custom");
    expect(ref.current).toBe(control);
  });

  it("does not change when disabled", async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(<Switch aria-label="Disabled" disabled onCheckedChange={onCheckedChange} />);
    const control = screen.getByRole("switch", { name: "Disabled" });
    expect(control).toBeDisabled();
    await user.click(control);
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it("toggles with the keyboard (Space)", async () => {
    const user = userEvent.setup();
    render(<Switch aria-label="Keyboard" />);
    const control = screen.getByRole("switch", { name: "Keyboard" });
    control.focus();
    await user.keyboard(" ");
    expect(control).toHaveAttribute("aria-checked", "true");
  });

  it("inherits the dark theme", () => {
    renderWithProviders(<Switch aria-label="Dark switch" />, { theme: "dark" });
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(screen.getByRole("switch", { name: "Dark switch" })).toBeInTheDocument();
  });
});
