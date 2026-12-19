import { useState } from "react";
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Dialog, DialogContent, DialogTitle } from "../components/dialog/dialog.js";
import {
  PortalContainerProvider,
  ThemeProvider,
  ThemeScript,
  getThemeScript,
  usePortalContainer,
  useTheme,
} from "./index.js";
import { installMatchMedia } from "../test/utils.js";

function ThemeProbe() {
  const { theme, resolvedTheme, systemTheme, setTheme, toggleTheme } = useTheme();
  return (
    <div>
      <output data-testid="theme">{theme}</output>
      <output data-testid="resolved">{resolvedTheme}</output>
      <output data-testid="system">{systemTheme}</output>
      <button type="button" onClick={() => setTheme("dark")}>
        Set dark
      </button>
      <button type="button" onClick={() => setTheme("light")}>
        Set light
      </button>
      <button type="button" onClick={() => setTheme("system")}>
        Set system
      </button>
      <button type="button" onClick={toggleTheme}>
        Toggle
      </button>
    </div>
  );
}

let mediaController: ReturnType<typeof installMatchMedia> | null = null;

afterEach(() => {
  mediaController?.restore();
  mediaController = null;
});

describe("ThemeProvider", () => {
  it("applies the default theme to the document and context", () => {
    render(
      <ThemeProvider defaultTheme="light">
        <ThemeProbe />
      </ThemeProvider>,
    );
    expect(screen.getByTestId("theme")).toHaveTextContent("light");
    expect(screen.getByTestId("resolved")).toHaveTextContent("light");
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
    expect(document.documentElement).toHaveAttribute("data-theme-resolved", "light");
    expect(document.documentElement.style.colorScheme).toBe("light");
  });

  it("switches, persists and toggles themes", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider defaultTheme="light" storageKey="test-theme">
        <ThemeProbe />
      </ThemeProvider>,
    );
    await user.click(screen.getByRole("button", { name: "Set dark" }));
    expect(screen.getByTestId("theme")).toHaveTextContent("dark");
    expect(screen.getByTestId("resolved")).toHaveTextContent("dark");
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(document.documentElement.style.colorScheme).toBe("dark");
    expect(window.localStorage.getItem("test-theme")).toBe("dark");

    await user.click(screen.getByRole("button", { name: "Toggle" }));
    expect(screen.getByTestId("theme")).toHaveTextContent("light");
    expect(window.localStorage.getItem("test-theme")).toBe("light");
  });

  it("reads a stored preference", () => {
    window.localStorage.setItem("ylui-theme", "dark");
    render(
      <ThemeProvider defaultTheme="light">
        <ThemeProbe />
      </ThemeProvider>,
    );
    expect(screen.getByTestId("theme")).toHaveTextContent("dark");
    expect(screen.getByTestId("resolved")).toHaveTextContent("dark");
  });

  it("follows the system color scheme when theme is system", async () => {
    mediaController = installMatchMedia(false);
    const user = userEvent.setup();
    render(
      <ThemeProvider defaultTheme="system">
        <ThemeProbe />
      </ThemeProvider>,
    );
    expect(screen.getByTestId("theme")).toHaveTextContent("system");
    expect(screen.getByTestId("system")).toHaveTextContent("light");
    expect(screen.getByTestId("resolved")).toHaveTextContent("light");
    expect(document.documentElement).toHaveAttribute("data-theme", "system");

    act(() => mediaController?.setDark(true));
    expect(screen.getByTestId("system")).toHaveTextContent("dark");
    expect(screen.getByTestId("resolved")).toHaveTextContent("dark");
    expect(document.documentElement).toHaveAttribute("data-theme-resolved", "dark");

    await user.click(screen.getByRole("button", { name: "Set light" }));
    expect(screen.getByTestId("theme")).toHaveTextContent("light");
    act(() => mediaController?.setDark(false));
    expect(screen.getByTestId("resolved")).toHaveTextContent("light");

    await user.click(screen.getByRole("button", { name: "Set system" }));
    expect(screen.getByTestId("theme")).toHaveTextContent("system");
  });

  it("normalizes system to light when enableSystem is false", async () => {
    mediaController = installMatchMedia(true);
    const user = userEvent.setup();
    render(
      <ThemeProvider defaultTheme="system" enableSystem={false}>
        <ThemeProbe />
      </ThemeProvider>,
    );
    expect(screen.getByTestId("theme")).toHaveTextContent("light");
    expect(screen.getByTestId("resolved")).toHaveTextContent("light");
    await user.click(screen.getByRole("button", { name: "Set system" }));
    expect(screen.getByTestId("theme")).toHaveTextContent("light");
    expect(window.localStorage.getItem("ylui-theme")).toBe("light");
  });

  it("reacts to storage events from other tabs", async () => {
    render(
      <ThemeProvider defaultTheme="light" storageKey="cross-tab">
        <ThemeProbe />
      </ThemeProvider>,
    );
    expect(screen.getByTestId("theme")).toHaveTextContent("light");
    act(() => {
      window.localStorage.setItem("cross-tab", "dark");
      window.dispatchEvent(new StorageEvent("storage", { key: "cross-tab", newValue: "dark" }));
    });
    await waitFor(() => expect(screen.getByTestId("theme")).toHaveTextContent("dark"));
  });

  it("falls back gracefully when localStorage throws", async () => {
    const user = userEvent.setup();
    const getItemSpy = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    const setItemSpy = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    render(
      <ThemeProvider defaultTheme="light" storageKey="broken-storage">
        <ThemeProbe />
      </ThemeProvider>,
    );
    await user.click(screen.getByRole("button", { name: "Set dark" }));
    expect(screen.getByTestId("theme")).toHaveTextContent("dark");
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    getItemSpy.mockRestore();
    setItemSpy.mockRestore();
  });

  it("throws a helpful error when useTheme is used outside the provider", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<ThemeProbe />)).toThrow(/ThemeProvider/);
    spy.mockRestore();
  });
});

describe("ThemeScript", () => {
  it("renders an inline script and generates the bootstrap code", () => {
    const { container } = render(<ThemeScript defaultTheme="light" storageKey="custom-key" />);
    const script = container.querySelector("script");
    expect(script).not.toBeNull();
    expect(script?.innerHTML).toContain("custom-key");
    expect(script?.innerHTML).toContain("data-theme");
    const code = getThemeScript({ defaultTheme: "dark", enableSystem: false });
    expect(code).toContain('"dark"');
    expect(code).toContain("false");
  });

  it("applies a stored dark theme before paint", () => {
    window.localStorage.setItem("bootstrap-theme", "dark");
    window.eval(
      getThemeScript({ storageKey: "bootstrap-theme", defaultTheme: "light", enableSystem: true }),
    );
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(document.documentElement).toHaveAttribute("data-theme-resolved", "dark");
    expect(document.documentElement.style.colorScheme).toBe("dark");
  });

  it("resolves system from the media query", () => {
    mediaController = installMatchMedia(true);
    window.eval(
      getThemeScript({ storageKey: "bootstrap-theme", defaultTheme: "system", enableSystem: true }),
    );
    expect(document.documentElement).toHaveAttribute("data-theme", "system");
    expect(document.documentElement).toHaveAttribute("data-theme-resolved", "dark");
  });

  it("falls back to the default theme for invalid stored values", () => {
    window.localStorage.setItem("bootstrap-theme", "neon");
    window.eval(
      getThemeScript({ storageKey: "bootstrap-theme", defaultTheme: "light", enableSystem: false }),
    );
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
    expect(document.documentElement).toHaveAttribute("data-theme-resolved", "light");
  });
});

describe("PortalContainerProvider", () => {
  it("redirects overlay portals into the provided container", () => {
    function ScopedPreview() {
      const [host, setHost] = useState<HTMLDivElement | null>(null);
      return (
        <div data-testid="portal-host" ref={setHost}>
          {host ? (
            <PortalContainerProvider container={host}>
              <Dialog open>
                <DialogContent showCloseButton={false} container={host}>
                  <DialogTitle>Scoped dialog</DialogTitle>
                </DialogContent>
              </Dialog>
            </PortalContainerProvider>
          ) : null}
        </div>
      );
    }

    render(<ScopedPreview />);
    const host = screen.getByTestId("portal-host");
    const dialog = screen.getByRole("dialog", { name: "Scoped dialog" });
    expect(host.contains(dialog)).toBe(true);
    expect(host.querySelector(".yl-overlay")).not.toBeNull();
  });

  it("exposes usePortalContainer and defaults to null", () => {
    function Probe() {
      const container = usePortalContainer();
      return <span>{container ? "has-container" : "no-container"}</span>;
    }
    render(<Probe />);
    expect(screen.getByText("no-container")).toBeInTheDocument();
  });
});
