import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Input } from "../input/input.js";
import { Label } from "./label.js";
import { renderWithProviders } from "../../test/utils.js";

describe("Label", () => {
  it("renders a native label with class and ref", () => {
    const ref = createRef<HTMLLabelElement>();
    render(
      <Label ref={ref} htmlFor="email" className="custom">
        Email
      </Label>,
    );
    const label = screen.getByText("Email");
    expect(label.tagName).toBe("LABEL");
    expect(label).toHaveAttribute("for", "email");
    expect(label).toHaveClass("yl-label", "custom");
    expect(ref.current).toBe(label);
  });

  it("focuses the associated control when clicked", async () => {
    const user = userEvent.setup();
    render(
      <>
        <Label htmlFor="username">Username</Label>
        <Input id="username" />
      </>,
    );
    await user.click(screen.getByText("Username"));
    expect(screen.getByRole("textbox", { name: "Username" })).toHaveFocus();
  });

  it("supports the disabled styling hook", () => {
    render(<Label data-disabled="true">Disabled label</Label>);
    expect(screen.getByText("Disabled label")).toHaveAttribute("data-disabled", "true");
  });

  it("inherits the dark theme", () => {
    renderWithProviders(<Label htmlFor="x">Dark label</Label>, { theme: "dark" });
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
  });
});
