import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "./accordion.js";
import { renderWithProviders } from "../../test/utils.js";

function Faq({ type = "single" }: { type?: "single" | "multiple" }) {
  return (
    <Accordion type={type} collapsible className="custom-accordion">
      <AccordionItem value="one">
        <AccordionHeader>
          <AccordionTrigger>What is YLUI?</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>A React component library.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="two">
        <AccordionHeader>
          <AccordionTrigger>Is it accessible?</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>Yes, built on Radix primitives.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="three" disabled>
        <AccordionHeader>
          <AccordionTrigger>Disabled item</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>Hidden content.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

describe("Accordion", () => {
  it("renders collapsed items with accessible triggers", () => {
    renderWithProviders(<Faq />);
    expect(screen.getAllByRole("button")).toHaveLength(3);
    const trigger = screen.getByRole("button", { name: "What is YLUI?" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger.closest(".yl-accordion")).toHaveClass("custom-accordion");
    expect(screen.queryByText("A React component library.")).not.toBeInTheDocument();
  });

  it("expands and collapses a single item on click", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Faq />);
    const trigger = screen.getByRole("button", { name: "What is YLUI?" });
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(await screen.findByText("A React component library.")).toBeInTheDocument();

    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("keeps only one item open in single mode", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Faq />);
    await user.click(screen.getByRole("button", { name: "What is YLUI?" }));
    expect(await screen.findByText("A React component library.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Is it accessible?" }));
    expect(await screen.findByText("Yes, built on Radix primitives.")).toBeInTheDocument();
    expect(screen.queryByText("A React component library.")).not.toBeInTheDocument();
  });

  it("allows multiple open items in multiple mode", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Faq type="multiple" />);
    await user.click(screen.getByRole("button", { name: "What is YLUI?" }));
    await user.click(screen.getByRole("button", { name: "Is it accessible?" }));
    expect(await screen.findByText("A React component library.")).toBeInTheDocument();
    expect(await screen.findByText("Yes, built on Radix primitives.")).toBeInTheDocument();
  });

  it("does not toggle disabled items and supports keyboard navigation", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Faq />);
    const disabled = screen.getByRole("button", { name: "Disabled item" });
    expect(disabled).toBeDisabled();
    await user.click(disabled);
    expect(screen.queryByText("Hidden content.")).not.toBeInTheDocument();

    const first = screen.getByRole("button", { name: "What is YLUI?" });
    first.focus();
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("button", { name: "Is it accessible?" })).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(await screen.findByText("Yes, built on Radix primitives.")).toBeInTheDocument();
  });

  it("inherits the dark theme", () => {
    renderWithProviders(<Faq />, { theme: "dark" });
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(screen.getByRole("button", { name: "What is YLUI?" })).toBeInTheDocument();
  });
});
