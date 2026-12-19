import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Textarea } from "./textarea.js";
import { renderWithProviders } from "../../test/utils.js";

describe("Textarea", () => {
  it("renders with three rows by default", () => {
    render(<Textarea aria-label="Message" />);
    const textarea = screen.getByRole("textbox", { name: "Message" });
    expect(textarea).toHaveAttribute("rows", "3");
    expect(textarea).toHaveClass("yl-textarea");
  });

  it("accepts text and forwards attributes, refs and className", async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLTextAreaElement>();
    render(<Textarea ref={ref} aria-label="Notes" rows={5} placeholder="Write…" className="extra" />);
    const textarea = screen.getByRole("textbox", { name: "Notes" });
    expect(textarea).toHaveAttribute("rows", "5");
    expect(textarea).toHaveClass("extra");
    expect(ref.current).toBe(textarea);
    await user.type(textarea, "Hello");
    expect(textarea).toHaveValue("Hello");
  });

  it("supports invalid and non-resizable variants", () => {
    render(<Textarea aria-label="Bio" invalid resize="none" />);
    const textarea = screen.getByRole("textbox", { name: "Bio" });
    expect(textarea).toHaveAttribute("aria-invalid", "true");
    expect(textarea).toHaveClass("yl-textarea--no-resize");
  });

  it("does not accept text when disabled", async () => {
    const user = userEvent.setup();
    render(<Textarea aria-label="Locked" disabled />);
    const textarea = screen.getByRole("textbox", { name: "Locked" });
    expect(textarea).toBeDisabled();
    await user.type(textarea, "nope");
    expect(textarea).toHaveValue("");
  });

  it("inherits the dark theme", () => {
    renderWithProviders(<Textarea aria-label="Dark notes" />, { theme: "dark" });
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(screen.getByRole("textbox", { name: "Dark notes" })).toBeInTheDocument();
  });
});
