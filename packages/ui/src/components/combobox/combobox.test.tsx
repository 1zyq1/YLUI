import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Combobox, type ComboboxOption } from "./combobox.js";
import { renderWithProviders } from "../../test/utils.js";

const FRAMEWORKS: ComboboxOption[] = [
  { value: "next", label: "Next.js", description: "The React framework" },
  { value: "vite", label: "Vite", description: "Next generation tooling" },
  { value: "svelte", label: "SvelteKit", description: "Web development, streamlined" },
  { value: "remix", label: "Remix", description: "Not available", disabled: true },
];

describe("Combobox", () => {
  it("renders a placeholder trigger and opens the searchable list", async () => {
    const user = userEvent.setup();
    render(
      <Combobox aria-label="Framework" options={FRAMEWORKS} searchPlaceholder="Search frameworks…" />,
    );
    const trigger = screen.getByRole("button", { name: "Framework" });
    expect(trigger).toHaveTextContent("Select an option");
    expect(trigger).toHaveAttribute("data-placeholder");

    await user.click(trigger);
    const dialog = await screen.findByRole("dialog", { name: "Choose an option" });
    expect(dialog).toBeInTheDocument();
    const search = screen.getByRole("combobox", { name: "Search frameworks…" });
    await waitFor(() => expect(search).toHaveFocus());
    expect(screen.getByRole("option", { name: /Next\.js/ })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: /SvelteKit/ })).toBeInTheDocument();
  });

  it("selects an option, updates the trigger and closes", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Combobox aria-label="Framework" options={FRAMEWORKS} onValueChange={onValueChange} />,
    );
    await user.click(screen.getByRole("button", { name: "Framework" }));
    await user.click(await screen.findByRole("option", { name: /SvelteKit/ }));
    expect(onValueChange).toHaveBeenCalledWith("svelte");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    const trigger = screen.getByRole("button", { name: "Framework" });
    expect(trigger).toHaveTextContent("SvelteKit");
    expect(trigger).not.toHaveAttribute("data-placeholder");
  });

  it("filters options as the user types and shows the empty state", async () => {
    const user = userEvent.setup();
    render(<Combobox aria-label="Framework" options={FRAMEWORKS} />);
    await user.click(screen.getByRole("button", { name: "Framework" }));
    const search = await screen.findByRole("combobox", { name: "Search…" });
    await waitFor(() => expect(search).toHaveFocus());

    await user.type(search, "vite");
    await waitFor(() =>
      expect(screen.queryByRole("option", { name: /Next\.js/ })).not.toBeInTheDocument(),
    );
    expect(screen.getByRole("option", { name: /Vite/ })).toBeInTheDocument();

    await user.clear(search);
    await user.type(search, "does-not-exist");
    expect(await screen.findByText("No results found.")).toBeInTheDocument();
  });

  it("hides unrelated options and matches multi-word queries", async () => {
    const user = userEvent.setup();
    render(<Combobox aria-label="Framework" options={FRAMEWORKS} />);
    await user.click(screen.getByRole("button", { name: "Framework" }));
    const search = await screen.findByRole("combobox", { name: "Search…" });
    await screen.findByRole("option", { name: /Next\.js/ });

    await user.type(search, "svelte");
    await waitFor(() =>
      expect(screen.queryByRole("option", { name: /Next\.js/ })).not.toBeInTheDocument(),
    );
    expect(screen.getByRole("option", { name: /SvelteKit/ })).toBeInTheDocument();
    expect(screen.queryByRole("option", { name: /Vite/ })).not.toBeInTheDocument();

    await user.clear(search);
    // Multi-word queries match when every word appears across the option's
    // value, label, description and keywords.
    fireEvent.change(search, { target: { value: "react framework" } });
    expect(search).toHaveValue("react framework");
    await waitFor(() => expect(screen.getByRole("option", { name: /Next\.js/ })).toBeInTheDocument());
    expect(screen.queryByRole("option", { name: /SvelteKit/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("option", { name: /Vite/ })).not.toBeInTheDocument();
  });

  it("supports keyboard selection with Enter and closes with Escape", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Combobox aria-label="Framework" options={FRAMEWORKS} onValueChange={onValueChange} />,
    );
    const trigger = screen.getByRole("button", { name: "Framework" });
    await user.click(trigger);
    const search = await screen.findByRole("combobox", { name: "Search…" });
    await user.type(search, "svelte");
    await waitFor(() => expect(screen.getByRole("option", { name: /SvelteKit/ })).toBeInTheDocument());
    await user.keyboard("{Enter}");
    expect(onValueChange).toHaveBeenCalledWith("svelte");
    await waitFor(() => expect(trigger).toHaveTextContent("SvelteKit"));
    expect(trigger).toHaveFocus();

    await user.keyboard("{Enter}");
    const reopenedSearch = await screen.findByRole("combobox", { name: "Search…" });
    expect(reopenedSearch).toHaveValue("");
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });

  it("does not select disabled options or open when disabled", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(
      <Combobox aria-label="Framework" options={FRAMEWORKS} onValueChange={onValueChange} />,
    );
    await user.click(screen.getByRole("button", { name: "Framework" }));
    const disabled = await screen.findByRole("option", { name: /Remix/ });
    expect(disabled).toHaveAttribute("aria-disabled", "true");
    await user.click(disabled);
    expect(onValueChange).not.toHaveBeenCalled();

    rerender(
      <Combobox aria-label="Framework" options={FRAMEWORKS} disabled onValueChange={onValueChange} />,
    );
    const trigger = screen.getByRole("button", { name: "Framework" });
    expect(trigger).toBeDisabled();
  });

  it("shows a loading state instead of options", async () => {
    const user = userEvent.setup();
    render(<Combobox aria-label="Framework" options={FRAMEWORKS} loading />);
    await user.click(screen.getByRole("button", { name: "Framework" }));
    expect(await screen.findByText("Loading options…")).toBeInTheDocument();
    expect(screen.queryByRole("option")).not.toBeInTheDocument();
  });

  it("supports clearable, controlled values, invalid state and forms", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { container } = render(
      <Combobox
        aria-label="Framework"
        options={FRAMEWORKS}
        defaultValue="next"
        clearable
        invalid
        name="framework"
        size="sm"
        className="custom-combobox"
        onValueChange={onValueChange}
      />,
    );
    const trigger = screen.getByRole("button", { name: "Framework" });
    expect(trigger).toHaveTextContent("Next.js");
    expect(trigger).toHaveAttribute("aria-invalid", "true");
    expect(container.querySelector(".yl-combobox")).toHaveClass("yl-combobox--sm", "custom-combobox");
    expect(container.querySelector('input[type="hidden"][name="framework"]')).toHaveValue("next");

    await user.click(screen.getByRole("button", { name: "Clear selection" }));
    expect(onValueChange).toHaveBeenCalledWith(null);
    expect(trigger).toHaveTextContent("Select an option");
    expect(trigger).toHaveFocus();
    expect(container.querySelector('input[type="hidden"][name="framework"]')).toHaveValue("");
  });

  it("supports controlled values and inherits the dark theme", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    renderWithProviders(
      <Combobox
        aria-label="Framework"
        options={FRAMEWORKS}
        value="next"
        onValueChange={onValueChange}
      />,
      { theme: "dark" },
    );
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    const trigger = screen.getByRole("button", { name: "Framework" });
    await user.click(trigger);
    await user.click(await screen.findByRole("option", { name: /Vite/ }));
    expect(onValueChange).toHaveBeenCalledWith("vite");
    expect(trigger).toHaveTextContent("Next.js");
  });
});
