import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs.js";
import { renderWithProviders } from "../../test/utils.js";

function SettingsTabs({ onValueChange }: { onValueChange?: (value: string) => void }) {
  return (
    <Tabs defaultValue="general" onValueChange={onValueChange}>
      <TabsList aria-label="Settings">
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="members">Members</TabsTrigger>
        <TabsTrigger value="billing" disabled>
          Billing
        </TabsTrigger>
      </TabsList>
      <TabsContent value="general">General settings</TabsContent>
      <TabsContent value="members">Member list</TabsContent>
      <TabsContent value="billing">Billing settings</TabsContent>
    </Tabs>
  );
}

describe("Tabs", () => {
  it("shows the default tab and panel", () => {
    renderWithProviders(<SettingsTabs />);
    expect(screen.getByRole("tablist", { name: "Settings" })).toHaveClass("yl-tabs__list");
    expect(screen.getByRole("tab", { name: "General" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("General settings");
    expect(screen.queryByText("Member list")).not.toBeInTheDocument();
  });

  it("switches tabs on click and reports changes", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    renderWithProviders(<SettingsTabs onValueChange={onValueChange} />);
    await user.click(screen.getByRole("tab", { name: "Members" }));
    expect(screen.getByRole("tab", { name: "Members" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Member list");
    expect(onValueChange).toHaveBeenCalledWith("members");
  });

  it("does not activate disabled tabs", async () => {
    const user = userEvent.setup();
    renderWithProviders(<SettingsTabs />);
    const billing = screen.getByRole("tab", { name: "Billing" });
    expect(billing).toBeDisabled();
    await user.click(billing);
    expect(screen.getByRole("tabpanel")).toHaveTextContent("General settings");
  });

  it("moves between tabs with arrow keys", async () => {
    const user = userEvent.setup();
    renderWithProviders(<SettingsTabs />);
    const general = screen.getByRole("tab", { name: "General" });
    general.focus();
    await user.keyboard("{ArrowRight}");
    const members = screen.getByRole("tab", { name: "Members" });
    expect(members).toHaveFocus();
    expect(members).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Member list");
    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("tab", { name: "General" })).toHaveAttribute("aria-selected", "true");
  });

  it("supports controlled usage and vertical orientation with custom class", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Tabs value="general" orientation="vertical" onValueChange={onValueChange}>
        <TabsList aria-label="Vertical" className="custom-list">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="members">Members</TabsTrigger>
        </TabsList>
        <TabsContent value="general" className="custom-panel">
          General settings
        </TabsContent>
        <TabsContent value="members">Member list</TabsContent>
      </Tabs>,
    );
    expect(screen.getByRole("tablist")).toHaveAttribute("aria-orientation", "vertical");
    expect(screen.getByRole("tablist")).toHaveClass("custom-list");
    await user.click(screen.getByRole("tab", { name: "Members" }));
    expect(onValueChange).toHaveBeenCalledWith("members");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("General settings");
    expect(screen.getByRole("tabpanel")).toHaveClass("custom-panel");
  });

  it("inherits the dark theme", () => {
    renderWithProviders(<SettingsTabs />, { theme: "dark" });
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(screen.getByRole("tabpanel")).toBeInTheDocument();
  });
});
