import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Button } from "../button/button.js";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./alert-dialog.js";
import { renderWithProviders } from "../../test/utils.js";

function DeleteDialog({ onConfirm }: { onConfirm?: () => void }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">Delete project</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete project?</AlertDialogTitle>
          <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

describe("AlertDialog", () => {
  it("opens with alertdialog semantics and focuses Cancel first", async () => {
    const user = userEvent.setup();
    renderWithProviders(<DeleteDialog />);
    await user.click(screen.getByRole("button", { name: "Delete project" }));

    const dialog = await screen.findByRole("alertdialog", { name: "Delete project?" });
    expect(dialog).toHaveAccessibleDescription("This action cannot be undone.");
    const cancel = screen.getByRole("button", { name: "Cancel" });
    expect(cancel).toHaveClass("yl-button", "yl-button--outline");
    await waitFor(() => expect(cancel).toHaveFocus());
  });

  it("confirms and closes when the action is clicked", async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    renderWithProviders(<DeleteDialog onConfirm={onConfirm} />);
    await user.click(screen.getByRole("button", { name: "Delete project" }));
    const action = await screen.findByRole("button", { name: "Delete" });
    expect(action).toHaveClass("yl-button--destructive");
    await user.click(action);
    expect(onConfirm).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
  });

  it("dismisses with Cancel and Escape", async () => {
    const user = userEvent.setup();
    renderWithProviders(<DeleteDialog />);
    await user.click(screen.getByRole("button", { name: "Delete project" }));
    await user.click(await screen.findByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());

    await user.click(screen.getByRole("button", { name: "Delete project" }));
    await screen.findByRole("alertdialog");
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
  });

  it("does not close when the overlay is clicked", async () => {
    const user = userEvent.setup();
    renderWithProviders(<DeleteDialog />);
    await user.click(screen.getByRole("button", { name: "Delete project" }));
    await screen.findByRole("alertdialog");
    await user.click(document.querySelector(".yl-overlay") as HTMLElement);
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
  });

  it("supports controlled open state and custom class names", async () => {
    const user = userEvent.setup();
    let open = true;
    const onOpenChange = vi.fn();
    const { rerender } = render(
      <AlertDialog open={open} onOpenChange={onOpenChange}>
        <AlertDialogContent className="custom-alert">
          <AlertDialogHeader>
            <AlertDialogTitle>Controlled</AlertDialogTitle>
            <AlertDialogDescription>Still open.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Close</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>,
    );
    expect(screen.getByRole("alertdialog")).toHaveClass("custom-alert");
    await user.keyboard("{Escape}");
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
    open = false;
    rerender(
      <AlertDialog open={open} onOpenChange={onOpenChange}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Controlled</AlertDialogTitle>
            <AlertDialogDescription>Closed by parent.</AlertDialogDescription>
          </AlertDialogHeader>
        </AlertDialogContent>
      </AlertDialog>,
    );
    await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
  });

  it("inherits the dark theme", async () => {
    const user = userEvent.setup();
    renderWithProviders(<DeleteDialog />, { theme: "dark" });
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    await user.click(screen.getByRole("button", { name: "Delete project" }));
    expect(await screen.findByRole("alertdialog")).toBeInTheDocument();
  });
});
