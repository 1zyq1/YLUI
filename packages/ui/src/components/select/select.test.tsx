import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./select.js";
import { renderWithProviders } from "../../test/utils.js";

function FrameworkSelect({
  onValueChange,
  disabled,
  invalid,
}: {
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  invalid?: boolean;
}) {
  return (
    <Select onValueChange={onValueChange}>
      <SelectTrigger aria-label="Framework" disabled={disabled} invalid={invalid}>
        <SelectValue placeholder="Choose a framework" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Frameworks</SelectLabel>
          <SelectItem value="next">Next.js</SelectItem>
          <SelectItem value="vite">Vite</SelectItem>
          <SelectItem value="remix" disabled>
            Remix
          </SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectItem value="other">Other</SelectItem>
      </SelectContent>
    </Select>
  );
}

describe("Select", () => {
  it("renders a trigger with placeholder and opens a listbox", async () => {
    const user = userEvent.setup();
    renderWithProviders(<FrameworkSelect />);
    const trigger = screen.getByRole("combobox", { name: "Framework" });
    expect(trigger).toHaveTextContent("Choose a framework");
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    await user.click(trigger);
    expect(await screen.findByRole("listbox")).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Next.js" })).toBeInTheDocument();
    expect(screen.getByText("Frameworks")).toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  it("selects an option, updates the value and calls onValueChange", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    renderWithProviders(<FrameworkSelect onValueChange={onValueChange} />);
    await user.click(screen.getByRole("combobox", { name: "Framework" }));
    await user.click(await screen.findByRole("option", { name: "Vite" }));
    expect(onValueChange).toHaveBeenCalledWith("vite");
    expect(screen.getByRole("combobox", { name: "Framework" })).toHaveTextContent("Vite");
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());
  });

  it("does not select disabled options", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    renderWithProviders(<FrameworkSelect onValueChange={onValueChange} />);
    await user.click(screen.getByRole("combobox", { name: "Framework" }));
    const option = await screen.findByRole("option", { name: "Remix" });
    expect(option).toHaveAttribute("aria-disabled", "true");
    await user.click(option);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("does not open when disabled", async () => {
    const user = userEvent.setup();
    renderWithProviders(<FrameworkSelect disabled />);
    const trigger = screen.getByRole("combobox", { name: "Framework" });
    expect(trigger).toBeDisabled();
    await user.click(trigger);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("supports keyboard selection and Escape", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    renderWithProviders(<FrameworkSelect onValueChange={onValueChange} />);
    const trigger = screen.getByRole("combobox", { name: "Framework" });
    await user.tab();
    expect(trigger).toHaveFocus();
    await user.click(trigger);
    await screen.findByRole("listbox");
    await waitFor(() =>
      expect(screen.getByRole("option", { name: "Next.js" })).toHaveAttribute(
        "data-highlighted",
        "",
      ),
    );
    await user.keyboard("{Enter}");
    await waitFor(() => expect(onValueChange).toHaveBeenCalledWith("next"));
    expect(trigger).toHaveTextContent("Next.js");

    await user.keyboard(" ");
    await screen.findByRole("listbox");
    await user.keyboard("{ArrowDown}{Enter}");
    await waitFor(() => expect(onValueChange).toHaveBeenCalledWith("vite"));
    expect(trigger).toHaveTextContent("Vite");

    await user.keyboard(" ");
    await screen.findByRole("listbox");
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());
  });

  it("renders invalid, custom class names and dark theme", async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <Select>
        <SelectTrigger aria-label="Dark select" invalid className="custom-trigger">
          <SelectValue placeholder="Pick" />
        </SelectTrigger>
        <SelectContent className="custom-content">
          <SelectItem value="a">Alpha</SelectItem>
        </SelectContent>
      </Select>,
      { theme: "dark" },
    );
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    const trigger = screen.getByRole("combobox", { name: "Dark select" });
    expect(trigger).toHaveAttribute("aria-invalid", "true");
    expect(trigger).toHaveClass("custom-trigger");
    await user.click(trigger);
    expect(await screen.findByRole("listbox")).toBeInTheDocument();
    expect(document.querySelector(".yl-select__content")).toHaveClass("custom-content");
  });
});
