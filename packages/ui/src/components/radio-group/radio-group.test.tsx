import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Label } from "../label/label.js";
import { RadioGroup, RadioGroupItem } from "./radio-group.js";
import { renderWithProviders } from "../../test/utils.js";

function Options({ disabled = false }: { disabled?: boolean }) {
  return (
    <>
      <RadioGroupItem value="starter" id="starter" disabled={disabled} />
      <Label htmlFor="starter">Starter</Label>
      <RadioGroupItem value="pro" id="pro" />
      <Label htmlFor="pro">Pro</Label>
      <RadioGroupItem value="scale" id="scale" />
      <Label htmlFor="scale">Scale</Label>
    </>
  );
}

describe("RadioGroup", () => {
  it("renders radio items and selects one by default", () => {
    render(
      <RadioGroup aria-label="Plan" defaultValue="pro">
        <Options />
      </RadioGroup>,
    );
    const radios = screen.getAllByRole("radio");
    expect(radios).toHaveLength(3);
    expect(screen.getByRole("radio", { name: "Pro" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("radio", { name: "Scale" })).toHaveAttribute("aria-checked", "false");
  });

  it("changes value and calls onValueChange", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <RadioGroup aria-label="Plan" defaultValue="starter" onValueChange={onValueChange}>
        <Options />
      </RadioGroup>,
    );
    await user.click(screen.getByRole("radio", { name: "Scale" }));
    expect(screen.getByRole("radio", { name: "Scale" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("radio", { name: "Starter" })).toHaveAttribute("aria-checked", "false");
    expect(onValueChange).toHaveBeenCalledWith("scale");
  });

  it("supports controlled usage and orientation", () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <RadioGroup
        aria-label="Controlled"
        orientation="horizontal"
        value="pro"
        onValueChange={onValueChange}
      >
        <Options />
      </RadioGroup>,
    );
    const group = screen.getByRole("radiogroup", { name: "Controlled" });
    expect(group).toHaveAttribute("aria-orientation", "horizontal");
    expect(container.querySelector(".yl-radio-group")).toHaveClass("yl-radio-group");
    expect(screen.getByRole("radio", { name: "Pro" })).toHaveAttribute("aria-checked", "true");
  });

  it("does not select a disabled option", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <RadioGroup aria-label="Plan" onValueChange={onValueChange}>
        <Options disabled />
      </RadioGroup>,
    );
    const starter = screen.getByRole("radio", { name: "Starter" });
    expect(starter).toBeDisabled();
    await user.click(starter);
    expect(onValueChange).not.toHaveBeenCalled();
    expect(starter).toHaveAttribute("aria-checked", "false");
  });

  it("moves selection with arrow keys", async () => {
    const user = userEvent.setup();
    render(
      <RadioGroup aria-label="Keyboard" defaultValue="starter">
        <Options />
      </RadioGroup>,
    );
    const starter = screen.getByRole("radio", { name: "Starter" });
    await user.tab();
    expect(starter).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    const pro = screen.getByRole("radio", { name: "Pro" });
    expect(pro).toHaveFocus();
    await user.keyboard(" ");
    expect(pro).toHaveAttribute("aria-checked", "true");
  });

  it("inherits the dark theme", () => {
    renderWithProviders(
      <RadioGroup aria-label="Dark plan" defaultValue="pro">
        <Options />
      </RadioGroup>,
      { theme: "dark" },
    );
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(screen.getByRole("radiogroup", { name: "Dark plan" })).toBeInTheDocument();
  });
});
