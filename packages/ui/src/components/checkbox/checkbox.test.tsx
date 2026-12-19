import { createRef, useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Checkbox } from "./checkbox.js";
import { Label } from "../label/label.js";
import { renderWithProviders } from "../../test/utils.js";

describe("Checkbox", () => {
  it("toggles when uncontrolled", async () => {
    const user = userEvent.setup();
    render(<Checkbox aria-label="Accept terms" defaultChecked={false} />);
    const checkbox = screen.getByRole("checkbox", { name: "Accept terms" });
    expect(checkbox).toHaveAttribute("aria-checked", "false");
    await user.click(checkbox);
    expect(checkbox).toHaveAttribute("aria-checked", "true");
    expect(checkbox).toHaveAttribute("data-state", "checked");
  });

  it("supports controlled state via onCheckedChange", async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(
      <Checkbox aria-label="Controlled" checked={false} onCheckedChange={onCheckedChange} />,
    );
    const checkbox = screen.getByRole("checkbox", { name: "Controlled" });
    await user.click(checkbox);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(checkbox).toHaveAttribute("aria-checked", "false");
  });

  it("supports the indeterminate state", () => {
    render(<Checkbox aria-label="Partial" checked="indeterminate" />);
    const checkbox = screen.getByRole("checkbox", { name: "Partial" });
    expect(checkbox).toHaveAttribute("aria-checked", "mixed");
    expect(checkbox).toHaveAttribute("data-state", "indeterminate");
  });

  it("associates with a label and forwards ref, className and invalid", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <>
        <Checkbox ref={ref} id="news" invalid className="custom" />
        <Label htmlFor="news">Newsletter</Label>
      </>,
    );
    const checkbox = screen.getByRole("checkbox", { name: "Newsletter" });
    expect(checkbox).toHaveClass("yl-checkbox", "custom");
    expect(checkbox).toHaveAttribute("aria-invalid", "true");
    expect(ref.current).toBe(checkbox);
  });

  it("does not toggle when disabled", async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(<Checkbox aria-label="Disabled" disabled onCheckedChange={onCheckedChange} />);
    const checkbox = screen.getByRole("checkbox", { name: "Disabled" });
    expect(checkbox).toBeDisabled();
    await user.click(checkbox);
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it("works in a controlled group with multiple checkboxes", async () => {
    const user = userEvent.setup();
    function Group() {
      const [values, setValues] = useState({ a: true, b: false });
      return (
        <>
          <Checkbox
            aria-label="A"
            checked={values.a}
            onCheckedChange={(checked) => setValues((prev) => ({ ...prev, a: checked === true }))}
          />
          <Checkbox
            aria-label="B"
            checked={values.b}
            onCheckedChange={(checked) => setValues((prev) => ({ ...prev, b: checked === true }))}
          />
          <output>{`${String(values.a)}-${String(values.b)}`}</output>
        </>
      );
    }
    render(<Group />);
    await user.click(screen.getByRole("checkbox", { name: "B" }));
    expect(screen.getByRole("status")).toHaveTextContent("true-true");
    await user.click(screen.getByRole("checkbox", { name: "A" }));
    expect(screen.getByRole("status")).toHaveTextContent("false-true");
  });

  it("inherits the dark theme", () => {
    renderWithProviders(<Checkbox aria-label="Dark checkbox" />, { theme: "dark" });
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(screen.getByRole("checkbox", { name: "Dark checkbox" })).toBeInTheDocument();
  });
});
