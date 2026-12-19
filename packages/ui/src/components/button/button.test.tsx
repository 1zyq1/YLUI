import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Button, buttonVariants } from "./button.js";
import { renderWithProviders } from "../../test/utils.js";

describe("Button", () => {
  it("renders a button with default type and variant classes", () => {
    render(<Button>Save changes</Button>);
    const button = screen.getByRole("button", { name: "Save changes" });
    expect(button).toHaveAttribute("type", "button");
    expect(button).toHaveClass("yl-button", "yl-button--primary", "yl-button--md");
  });

  it("supports variants, sizes, custom className and refs", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Button ref={ref} variant="outline" size="lg" className="custom-class">
        Export
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Export" });
    expect(button).toHaveClass("yl-button--outline", "yl-button--lg", "custom-class");
    expect(ref.current).toBe(button);
    expect(buttonVariants({ variant: "ghost", size: "icon" })).toContain("yl-button--icon");
  });

  it("calls onClick and respects a custom type", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button type="submit" onClick={onClick}>
        Submit
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Submit" });
    expect(button).toHaveAttribute("type", "submit");
    await user.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("does not fire onClick when disabled", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Disabled
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Disabled" });
    expect(button).toBeDisabled();
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("handles loading state with aria-busy and blocked activation", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { container } = render(
      <Button loading onClick={onClick}>
        Saving
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Saving" });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(button).toHaveAttribute("data-loading");
    expect(container.querySelector(".yl-button__spinner")).toBeInTheDocument();
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("supports asChild and integrates with links", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
    render(
      <Button asChild variant="secondary">
        <a href="/docs" onClick={onClick}>
          Documentation
        </a>
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Documentation" });
    expect(link).toHaveClass("yl-button", "yl-button--secondary");
    await user.click(link);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("blocks asChild activation while loading", async () => {
    const user = userEvent.setup();
    const childClick = vi.fn();
    render(
      <Button asChild loading>
        <a href="/docs" onClick={childClick}>
          Documentation
        </a>
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Documentation" });
    expect(link).toHaveAttribute("aria-busy", "true");
    await user.click(link);
    expect(childClick).not.toHaveBeenCalled();
  });

  it("inherits the dark theme from the provider", () => {
    renderWithProviders(<Button>Dark action</Button>, { theme: "dark" });
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(screen.getByRole("button", { name: "Dark action" })).toBeInTheDocument();
  });
});
