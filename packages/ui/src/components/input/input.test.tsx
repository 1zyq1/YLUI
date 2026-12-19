import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Input } from "./input.js";
import { Label } from "../label/label.js";
import { renderWithProviders } from "../../test/utils.js";

describe("Input", () => {
  it("renders with defaults and forwards native attributes", () => {
    render(<Input placeholder="Email address" name="email" required />);
    const input = screen.getByPlaceholderText("Email address");
    expect(input).toHaveAttribute("type", "text");
    expect(input).toHaveAttribute("name", "email");
    expect(input).toBeRequired();
    expect(input).toHaveClass("yl-input", "yl-input--md");
  });

  it("associates with a Label and accepts input", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <>
        <Label htmlFor="name">Full name</Label>
        <Input id="name" onChange={onChange} />
      </>,
    );
    const input = screen.getByLabelText("Full name");
    await user.type(input, "Ada");
    expect(input).toHaveValue("Ada");
    expect(onChange).toHaveBeenCalled();
  });

  it("supports sizes, invalid state, custom className and refs", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Input ref={ref} size="sm" invalid className="custom" aria-label="Username" />);
    const input = screen.getByRole("textbox", { name: "Username" });
    expect(input).toHaveClass("yl-input--sm", "custom");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(ref.current).toBe(input);
  });

  it("does not accept typing when disabled", async () => {
    const user = userEvent.setup();
    render(<Input aria-label="Disabled field" disabled />);
    const input = screen.getByRole("textbox", { name: "Disabled field" });
    expect(input).toBeDisabled();
    await user.type(input, "nope");
    expect(input).toHaveValue("");
  });

  it("preserves a caller-provided aria-invalid value", () => {
    render(<Input aria-label="Field" aria-invalid="grammar" />);
    expect(screen.getByRole("textbox", { name: "Field" })).toHaveAttribute(
      "aria-invalid",
      "grammar",
    );
  });

  it("inherits the dark theme from the provider", () => {
    renderWithProviders(<Input aria-label="Dark input" />, { theme: "dark" });
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(screen.getByRole("textbox", { name: "Dark input" })).toBeInTheDocument();
  });
});
