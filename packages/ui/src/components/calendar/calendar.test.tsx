import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Calendar } from "./calendar.js";
import { renderWithProviders } from "../../test/utils.js";

const JANUARY_2026 = new Date(2026, 0, 1);

describe("Calendar", () => {
  it("renders a month grid with an accessible heading and weekday labels", () => {
    render(<Calendar defaultMonth={JANUARY_2026} />);
    expect(screen.getByRole("grid")).toHaveAccessibleName("January 2026");
    const headers = screen.getAllByRole("columnheader");
    expect(headers).toHaveLength(7);
    expect(headers[0]).toHaveTextContent("Mon");
    expect(headers[6]).toHaveTextContent("Sun");
    expect(screen.getByRole("button", { name: /Thursday, January 15, 2026/ })).toBeInTheDocument();
  });

  it("selects a day when uncontrolled", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<Calendar defaultMonth={JANUARY_2026} onSelect={onSelect} />);
    const day = screen.getByRole("button", { name: /Thursday, January 15, 2026/ });
    expect(day).toHaveAttribute("aria-pressed", "false");
    await user.click(day);
    expect(day).toHaveAttribute("aria-pressed", "true");
    expect(day).toHaveAttribute("data-selected");
    const [selected] = onSelect.mock.calls[0] as [Date];
    expect(selected.getFullYear()).toBe(2026);
    expect(selected.getMonth()).toBe(0);
    expect(selected.getDate()).toBe(15);
  });

  it("supports controlled selection", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const { rerender } = render(
      <Calendar selected={new Date(2026, 0, 10)} defaultMonth={JANUARY_2026} onSelect={onSelect} />,
    );
    expect(screen.getByRole("button", { name: /Saturday, January 10, 2026/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await user.click(screen.getByRole("button", { name: /Thursday, January 15, 2026/ }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: /Saturday, January 10, 2026/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    rerender(
      <Calendar selected={new Date(2026, 0, 15)} defaultMonth={JANUARY_2026} onSelect={onSelect} />,
    );
    expect(screen.getByRole("button", { name: /Thursday, January 15, 2026/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("navigates days, weeks and months with the keyboard", async () => {
    const user = userEvent.setup();
    render(<Calendar defaultMonth={JANUARY_2026} />);
    const firstDay = screen.getByRole("button", { name: /Thursday, January 1, 2026/ });
    expect(firstDay).toHaveAttribute("tabindex", "0");
    expect(screen.getByRole("button", { name: /Friday, January 2, 2026/ })).toHaveAttribute(
      "tabindex",
      "-1",
    );

    firstDay.focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("button", { name: /Friday, January 2, 2026/ })).toHaveFocus();

    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("button", { name: /Friday, January 9, 2026/ })).toHaveFocus();

    await user.keyboard("{Home}");
    expect(screen.getByRole("button", { name: /Monday, January 5, 2026/ })).toHaveFocus();

    await user.keyboard("{End}");
    expect(screen.getByRole("button", { name: /Sunday, January 11, 2026/ })).toHaveFocus();

    await user.keyboard("{PageDown}");
    await waitFor(() => expect(screen.getByRole("grid")).toHaveAccessibleName("February 2026"));
    expect(screen.getByRole("button", { name: /Wednesday, February 11, 2026/ })).toHaveFocus();

    await user.keyboard("{Shift>}{PageUp}{/Shift}");
    await waitFor(() => expect(screen.getByRole("grid")).toHaveAccessibleName("February 2025"));
  });

  it("navigates months with the header buttons", async () => {
    const user = userEvent.setup();
    render(<Calendar defaultMonth={JANUARY_2026} />);
    await user.click(screen.getByRole("button", { name: "Next month" }));
    expect(screen.getByRole("grid")).toHaveAccessibleName("February 2026");
    await user.click(screen.getByRole("button", { name: "Previous month" }));
    expect(screen.getByRole("grid")).toHaveAccessibleName("January 2026");
  });

  it("respects minDate, maxDate and custom disabled days", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <Calendar
        defaultMonth={JANUARY_2026}
        minDate={new Date(2026, 0, 10)}
        maxDate={new Date(2026, 0, 20)}
        disabled={(date) => date.getDay() === 0}
        onSelect={onSelect}
      />,
    );
    expect(screen.getByRole("button", { name: "Previous month" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Next month" })).toBeDisabled();

    const beforeMin = screen.getByRole("button", { name: /Friday, January 9, 2026/ });
    const sunday = screen.getByRole("button", { name: /Sunday, January 18, 2026/ });
    expect(beforeMin).toHaveAttribute("aria-disabled", "true");
    expect(sunday).toHaveAttribute("aria-disabled", "true");
    await user.click(beforeMin);
    await user.click(sunday);
    expect(onSelect).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: /Thursday, January 15, 2026/ }));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it("supports controlled month changes", async () => {
    const user = userEvent.setup();
    const onMonthChange = vi.fn();
    const { rerender } = render(
      <Calendar month={JANUARY_2026} onMonthChange={onMonthChange} />,
    );
    await user.click(screen.getByRole("button", { name: "Next month" }));
    expect(onMonthChange).toHaveBeenCalledTimes(1);
    const [nextMonth] = onMonthChange.mock.calls[0] as [Date];
    expect(nextMonth.getMonth()).toBe(1);
    expect(nextMonth.getDate()).toBe(1);
    expect(screen.getByRole("grid")).toHaveAccessibleName("January 2026");

    rerender(<Calendar month={new Date(2026, 1, 1)} onMonthChange={onMonthChange} />);
    expect(screen.getByRole("grid")).toHaveAccessibleName("February 2026");
  });

  it("can hide outside days and renders footer content", () => {
    const { rerender } = render(
      <Calendar
        defaultMonth={JANUARY_2026}
        showOutsideDays={false}
        footer={<span>Today</span>}
      />,
    );
    expect(screen.queryByRole("button", { name: /December 29, 2025/ })).not.toBeInTheDocument();
    expect(screen.getByText("Today")).toBeInTheDocument();

    rerender(<Calendar defaultMonth={JANUARY_2026} showOutsideDays />);
    const outsideDay = screen.getByRole("button", { name: /Monday, December 29, 2025/ });
    expect(outsideDay).toHaveAttribute("data-outside");
  });

  it("supports locale and weekStartsOn", () => {
    render(<Calendar defaultMonth={JANUARY_2026} locale="zh-CN" weekStartsOn={0} />);
    const grid = screen.getByRole("grid");
    expect(grid).toHaveAccessibleName("2026年1月");
    const headers = within(grid).getAllByRole("columnheader");
    expect(headers[0]).toHaveTextContent("周日");
  });

  it("selects an outside day and moves to that month", async () => {
    const user = userEvent.setup();
    render(<Calendar defaultMonth={JANUARY_2026} />);
    const outsideDay = screen.getByRole("button", { name: /Monday, December 29, 2025/ });
    await user.click(outsideDay);
    await waitFor(() => expect(screen.getByRole("grid")).toHaveAccessibleName("December 2025"));
  });

  it("applies custom class names and inherits the dark theme", () => {
    renderWithProviders(<Calendar defaultMonth={JANUARY_2026} className="custom-calendar" />, {
      theme: "dark",
    });
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(screen.getByRole("grid").closest(".yl-calendar")).toHaveClass("custom-calendar");
  });
});
