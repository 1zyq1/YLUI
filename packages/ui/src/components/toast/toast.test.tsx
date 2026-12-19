import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Button } from "../button/button.js";
import { ToastProvider, useToast } from "./toast.js";
import { renderWithProviders } from "../../test/utils.js";

function ToastTriggers() {
  const { toast, dismiss } = useToast();
  return (
    <div>
      <Button
        onClick={() =>
          toast({
            title: "Deployment started",
            description: "Production build is running.",
            variant: "info",
          })
        }
      >
        Show toast
      </Button>
      <Button
        onClick={() =>
          toast({
            title: "Project archived",
            description: "You can restore it later.",
            variant: "success",
            action: { label: "Undo", onClick: () => onUndo() },
          })
        }
      >
        Show action
      </Button>
      <Button onClick={() => dismiss()}>Dismiss all</Button>
    </div>
  );
}

const onUndo = vi.fn();

describe("Toast", () => {
  it("renders a toast with title, description and variant", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ToastTriggers />);
    await user.click(screen.getByRole("button", { name: "Show toast" }));
    expect(await screen.findByText("Deployment started")).toBeInTheDocument();
    expect(screen.getByText("Production build is running.")).toBeInTheDocument();
    expect(screen.getByText("Deployment started").closest(".yl-toast")).toHaveAttribute(
      "data-variant",
      "info",
    );
    expect(document.querySelector(".yl-toast__viewport")).toBeInTheDocument();
  });

  it("runs the action and dismisses the toast", async () => {
    const user = userEvent.setup();
    onUndo.mockClear();
    renderWithProviders(<ToastTriggers />);
    await user.click(screen.getByRole("button", { name: "Show action" }));
    const undo = await screen.findByRole("button", { name: "Undo" });
    await user.click(undo);
    expect(onUndo).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByText("Project archived")).not.toBeInTheDocument());
  });

  it("closes with the close button", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ToastTriggers />);
    await user.click(screen.getByRole("button", { name: "Show toast" }));
    await screen.findByText("Deployment started");
    await user.click(screen.getByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByText("Deployment started")).not.toBeInTheDocument());
  });

  it("dismisses all toasts through the context", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ToastTriggers />);
    await user.click(screen.getByRole("button", { name: "Show toast" }));
    await user.click(screen.getByRole("button", { name: "Show action" }));
    expect(await screen.findByText("Deployment started")).toBeInTheDocument();
    expect(await screen.findByText("Project archived")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Dismiss all" }));
    await waitFor(() => expect(screen.queryByText("Deployment started")).not.toBeInTheDocument());
    expect(screen.queryByText("Project archived")).not.toBeInTheDocument();
  });

  it("auto-dismisses after its duration", async () => {
    const user = userEvent.setup();
    function Auto() {
      const { toast } = useToast();
      return (
        <Button onClick={() => toast({ title: "Auto toast", duration: 40 })}>Auto</Button>
      );
    }
    renderWithProviders(<Auto />);
    await user.click(screen.getByRole("button", { name: "Auto" }));
    expect(await screen.findByText("Auto toast")).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByText("Auto toast")).not.toBeInTheDocument(), {
      timeout: 2000,
    });
  });

  it("drops the oldest toast beyond maxToasts", async () => {
    const user = userEvent.setup();
    function Many() {
      const { toast } = useToast();
      return (
        <>
          <Button onClick={() => toast({ title: "First toast", duration: 60000 })}>First</Button>
          <Button onClick={() => toast({ title: "Second toast", duration: 60000 })}>Second</Button>
        </>
      );
    }
    renderWithProviders(
      <ToastProvider maxToasts={1}>
        <Many />
      </ToastProvider>,
    );
    await user.click(screen.getByRole("button", { name: "First" }));
    await screen.findByText("First toast");
    await user.click(screen.getByRole("button", { name: "Second" }));
    await screen.findByText("Second toast");
    expect(screen.queryByText("First toast")).not.toBeInTheDocument();
  });

  it("useToast throws outside a provider", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    function Invalid() {
      useToast();
      return null;
    }
    expect(() => render(<Invalid />)).toThrow(/ToastProvider/);
    spy.mockRestore();
  });

  it("inherits the dark theme", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ToastTriggers />, { theme: "dark" });
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    await user.click(screen.getByRole("button", { name: "Show toast" }));
    expect(await screen.findByText("Deployment started")).toBeInTheDocument();
  });
});
