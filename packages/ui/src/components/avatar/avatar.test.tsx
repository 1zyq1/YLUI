import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { Avatar, AvatarFallback, AvatarImage } from "./avatar.js";
import { renderWithProviders } from "../../test/utils.js";

describe("Avatar", () => {
  it("renders the fallback when no image is provided", () => {
    render(
      <Avatar>
        <AvatarFallback>YL</AvatarFallback>
      </Avatar>,
    );
    expect(screen.getByText("YL")).toHaveClass("yl-avatar__fallback");
  });

  it("supports sizes, className and refs", () => {
    const ref = createRef<HTMLSpanElement>();
    const { container } = render(
      <Avatar ref={ref} size="xl" className="custom">
        <AvatarFallback>AB</AvatarFallback>
      </Avatar>,
    );
    const root = container.querySelector(".yl-avatar");
    expect(root).toHaveClass("yl-avatar--xl", "custom");
    expect(ref.current).toBe(root);
  });

  it("renders an image element once it has loaded", () => {
    class LoadedImage extends EventTarget {
      complete = false;
      naturalWidth = 0;
      crossOrigin: string | null = null;
      referrerPolicy = "";
      private source = "";

      get src(): string {
        return this.source;
      }

      set src(value: string) {
        this.source = value;
        this.complete = true;
        this.naturalWidth = 64;
      }
    }
    vi.stubGlobal("Image", LoadedImage);

    const { container } = render(
      <Avatar size="lg">
        <AvatarImage src="https://example.com/avatar.png" alt="Ada Lovelace" />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>,
    );
    const image = container.querySelector("img");
    expect(image).toHaveAttribute("src", "https://example.com/avatar.png");
    expect(image).toHaveAttribute("alt", "Ada Lovelace");
    expect(container.querySelector(".yl-avatar--lg")).toBeInTheDocument();
    expect(screen.queryByText("AL")).not.toBeInTheDocument();
  });

  it("shows the fallback when the image is missing", () => {
    render(
      <Avatar size="sm">
        <AvatarImage alt="Missing" />
        <AvatarFallback>M</AvatarFallback>
      </Avatar>,
    );
    expect(screen.getByText("M")).toBeInTheDocument();
  });

  it("inherits the dark theme", () => {
    renderWithProviders(
      <Avatar>
        <AvatarFallback>DK</AvatarFallback>
      </Avatar>,
      { theme: "dark" },
    );
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(screen.getByText("DK")).toBeInTheDocument();
  });
});
