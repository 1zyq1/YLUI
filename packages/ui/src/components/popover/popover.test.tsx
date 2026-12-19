import { useState } from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Button } from "../button/button.js";
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "./popover.js";
import { renderWithProviders } from "../../test/utils.js";

function ProfilePopover() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open profile</Button>
      </PopoverTrigger>
      <PopoverContent aria-label="Profile summary" className="custom-popover">
        <p>Ada Lovelace</p>
        <PopoverClose asChild>
          <Button size="sm">Done</Button>
        </PopoverClose>
      </PopoverContent>
    </Popover>
  );
}

describe("Popover", () => {
  it("opens on click with dialog semantics and custom class", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ProfilePopover />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Open profile" }));
    const dialog = await screen.findByRole("dialog", { name: "Profile summary" });
    expect(dialog).toHaveClass("yl-popover__content", "custom-popover");
    expect(screen.getByText("Ada Lovelace")).toBeInTheDocument();
  });

  it("closes with Escape and restores focus", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ProfilePopover />);
    const trigger = screen.getByRole("button", { name: "Open profile" });
    await user.click(trigger);
    await screen.findByRole("dialog");
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });

  it("closes with PopoverClose", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ProfilePopover />);
    await user.click(screen.getByRole("button", { name: "Open profile" }));
    await screen.findByRole("dialog");
    await user.click(screen.getByRole("button", { name: "Done" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("closes when clicking outside", async () => {
    const user = userEvent.setup();
    render(
      <div>
        <button type="button">Outside</button>
        <Popover>
          <PopoverTrigger asChild>
            <Button>Open</Button>
          </PopoverTrigger>
          <PopoverContent aria-label="Outside test">Content</PopoverContent>
        </Popover>
      </div>,
    );
    await user.click(screen.getByRole("button", { name: "Open" }));
    await screen.findByRole("dialog");
    await user.click(screen.getByRole("button", { name: "Outside" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("supports controlled state and reports changes", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    function Controlled() {
      const [open, setOpen] = useState(false);
      return (
        <Popover
          open={open}
          onOpenChange={(next) => {
            onOpenChange(next);
            setOpen(next);
          }}
        >
          <PopoverTrigger asChild>
            <Button>Controlled popover</Button>
          </PopoverTrigger>
          <PopoverContent aria-label="Controlled content">Controlled content</PopoverContent>
        </Popover>
      );
    }
    renderWithProviders(<Controlled />);
    await user.click(screen.getByRole("button", { name: "Controlled popover" }));
    expect(await screen.findByRole("dialog", { name: "Controlled content" })).toBeInTheDocument();
    expect(onOpenChange).toHaveBeenCalledWith(true);
  });

  it("inherits the dark theme", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ProfilePopover />, { theme: "dark" });
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    await user.click(screen.getByRole("button", { name: "Open profile" }));
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
  });
});
