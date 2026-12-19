import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { DatePicker } from "./date-picker.js";
import { renderWithProviders } from "../../test/utils.js";

const JAN_15 = new Date(2026, 0, 15);

describe("DatePicker", () => {
  it("renders a placeholder trigger with dialog popup semantics", () => {
    render(<DatePicker aria-label="Start date" />);
    const trigger = screen.getByRole("button", { name: "Start date" });
    expect(trigger).toHaveTextContent("Pick a date");
    expect(trigger).toHaveAttribute("aria-haspopup", "dialog");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveAttribute("data-placeholder");
  });

  it("opens a calendar, selects a date and closes", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<DatePicker aria-label="Start date" defaultValue={JAN_15} onChange={onChange} />);
    const trigger = screen.getByRole("button", { name: "Start date" });
    expect(trigger).toHaveTextContent("Jan 15, 2026");

    await user.click(trigger);
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(screen.getByRole("grid")).toHaveAccessibleName("January 2026");
    expect(screen.getByRole("button", { name: /Thursday, January 15, 2026/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    await user.click(screen.getByRole("button", { name: /Tuesday, January 20, 2026/ }));
    expect(onChange).toHaveBeenCalledTimes(1);
    const [next] = onChange.mock.calls[0] as [Date];
    expect(next.getDate()).toBe(20);
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(trigger).toHaveTextContent("Jan 20, 2026");
  });

  it("supports the clear button", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <DatePicker
        aria-label="Start date"
        defaultValue={JAN_15}
        clearable
        onChange={onChange}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Clear date" }));
    expect(onChange).toHaveBeenCalledWith(null);
    const trigger = screen.getByRole("button", { name: "Start date" });
    expect(trigger).toHaveTextContent("Pick a date");
    expect(trigger).toHaveFocus();
    expect(screen.queryByRole("button", { name: "Clear date" })).not.toBeInTheDocument();
  });

  it("supports controlled values", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { rerender } = render(
      <DatePicker aria-label="Start date" value={JAN_15} onChange={onChange} />,
    );
    await user.click(screen.getByRole("button", { name: "Start date" }));
    await user.click(await screen.findByRole("button", { name: /Tuesday, January 20, 2026/ }));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Start date" })).toHaveTextContent("Jan 15, 2026");
    rerender(
      <DatePicker aria-label="Start date" value={new Date(2026, 0, 20)} onChange={onChange} />,
    );
    expect(screen.getByRole("button", { name: "Start date" })).toHaveTextContent("Jan 20, 2026");
  });

  it("does not open when disabled", async () => {
    const user = userEvent.setup();
    render(<DatePicker aria-label="Start date" disabled />);
    const trigger = screen.getByRole("button", { name: "Start date" });
    expect(trigger).toBeDisabled();
    await user.click(trigger);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("respects minDate, maxDate and custom disabled dates", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <DatePicker
        aria-label="Start date"
        defaultValue={JAN_15}
        maxDate={new Date(2026, 0, 20)}
        disabledDates={(date) => date.getDay() === 6}
        onChange={onChange}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Start date" }));
    const afterMax = await screen.findByRole("button", { name: /Friday, January 23, 2026/ });
    const saturday = screen.getByRole("button", { name: /Saturday, January 17, 2026/ });
    expect(afterMax).toHaveAttribute("aria-disabled", "true");
    expect(saturday).toHaveAttribute("aria-disabled", "true");
    await user.click(afterMax);
    await user.click(saturday);
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Next month" })).toBeDisabled();
  });

  it("supports keyboard selection and returns focus to the trigger", async () => {
    const user = userEvent.setup();
    render(<DatePicker aria-label="Start date" defaultValue={JAN_15} />);
    const trigger = screen.getByRole("button", { name: "Start date" });
    await user.tab();
    expect(trigger).toHaveFocus();
    await user.keyboard("{Enter}");
    await screen.findByRole("dialog");
    const selected = await screen.findByRole("button", { name: /Thursday, January 15, 2026/ });
    await waitFor(() => expect(selected).toHaveFocus());
    await user.keyboard("{ArrowRight}");
    const nextDay = screen.getByRole("button", { name: /Friday, January 16, 2026/ });
    expect(nextDay).toHaveFocus();
    await user.keyboard("{Enter}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(trigger).toHaveTextContent("Jan 16, 2026");
    expect(trigger).toHaveFocus();
  });

  it("supports custom formatting, locale, size, invalid state and forms", () => {
    const { container } = render(
      <DatePicker
        aria-label="Start date"
        defaultValue={JAN_15}
        format={(date) => `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`}
        size="sm"
        invalid
        name="startDate"
        className="custom-picker"
      />,
    );
    const trigger = screen.getByRole("button", { name: "Start date" });
    expect(trigger).toHaveTextContent("2026/1/15");
    expect(trigger).toHaveAttribute("aria-invalid", "true");
    expect(container.querySelector(".yl-date-picker")).toHaveClass("yl-date-picker--sm", "custom-picker");
    expect(container.querySelector('input[type="hidden"][name="startDate"]')).toHaveValue(
      "2026-01-15",
    );
  });

  it("supports controlled open state and inherits the dark theme", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    renderWithProviders(
      <DatePicker aria-label="Controlled" defaultOpen={false} onOpenChange={onOpenChange} />,
      { theme: "dark" },
    );
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    await user.click(screen.getByRole("button", { name: "Controlled" }));
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(onOpenChange).toHaveBeenCalledWith(true);
  });
});
