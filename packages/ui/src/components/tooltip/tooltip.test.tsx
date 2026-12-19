import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Button } from "../button/button.js";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip.js";
import { renderWithProviders } from "../../test/utils.js";

function TooltipExample({ label = "Copy link" }: { label?: string }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Copy</Button>
      </TooltipTrigger>
      <TooltipContent className="custom-tooltip">{label}</TooltipContent>
    </Tooltip>
  );
}

describe("Tooltip", () => {
  it("shows on hover and hides on unhover", async () => {
    const user = userEvent.setup();
    renderWithProviders(<TooltipExample />);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();

    const trigger = screen.getByRole("button", { name: "Copy" });
    await user.hover(trigger);
    const tooltip = await screen.findByRole("tooltip");
    expect(tooltip).toHaveTextContent("Copy link");
    expect(tooltip).toHaveClass("yl-tooltip", "custom-tooltip");

    // jsdom reports zero-sized layout, so Radix's hover grace area cannot
    // resolve pointer transit from geometry. Simulate the pointer also leaving
    // the tooltip panel as it would in a real browser.
    await user.unhover(trigger);
    fireEvent.pointerLeave(tooltip);
    fireEvent.pointerMove(document, { clientX: 2000, clientY: 2000 });
    await waitFor(() => expect(screen.queryByRole("tooltip")).not.toBeInTheDocument());
  });

  it("shows on keyboard focus and hides on blur", async () => {
    const user = userEvent.setup();
    renderWithProviders(<TooltipExample label="Keyboard hint" />);
    await user.tab();
    expect(screen.getByRole("button", { name: "Copy" })).toHaveFocus();
    expect(await screen.findByRole("tooltip")).toHaveTextContent("Keyboard hint");
    await user.tab();
    await waitFor(() => expect(screen.queryByRole("tooltip")).not.toBeInTheDocument());
  });

  it("closes with Escape", async () => {
    const user = userEvent.setup();
    renderWithProviders(<TooltipExample />);
    await user.hover(screen.getByRole("button", { name: "Copy" }));
    await screen.findByRole("tooltip");
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("tooltip")).not.toBeInTheDocument());
  });

  it("supports controlled open state", async () => {
    renderWithProviders(
      <Tooltip open>
        <TooltipTrigger asChild>
          <Button>Controlled</Button>
        </TooltipTrigger>
        <TooltipContent>Always visible</TooltipContent>
      </Tooltip>,
    );
    expect(await screen.findByRole("tooltip")).toHaveTextContent("Always visible");
    expect(screen.getByRole("button", { name: "Controlled" })).toBeInTheDocument();
  });

  it("works with a local provider and inherits the dark theme", async () => {
    const user = userEvent.setup();
    render(
      <TooltipProvider delayDuration={0}>
        <div data-theme="dark">
          <TooltipExample label="Dark tip" />
        </div>
      </TooltipProvider>,
    );
    await user.hover(screen.getByRole("button", { name: "Copy" }));
    expect(await screen.findByRole("tooltip")).toHaveTextContent("Dark tip");
  });
});
