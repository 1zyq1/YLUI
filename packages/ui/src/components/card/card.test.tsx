import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card.js";
import { renderWithProviders } from "../../test/utils.js";

describe("Card", () => {
  it("renders all card parts with semantic structure", () => {
    render(
      <Card data-testid="card">
        <CardHeader>
          <CardTitle>Deployment</CardTitle>
          <CardDescription>Production environment</CardDescription>
        </CardHeader>
        <CardContent>Healthy</CardContent>
        <CardFooter>Updated just now</CardFooter>
      </Card>,
    );
    expect(screen.getByTestId("card")).toHaveClass("yl-card");
    expect(screen.getByRole("heading", { name: "Deployment", level: 3 })).toHaveClass(
      "yl-card__title",
    );
    expect(screen.getByText("Production environment")).toHaveClass("yl-card__description");
    expect(screen.getByText("Healthy")).toHaveClass("yl-card__content");
    expect(screen.getByText("Updated just now")).toHaveClass("yl-card__footer");
  });

  it("forwards refs, className and native props on every part", () => {
    const cardRef = createRef<HTMLDivElement>();
    render(
      <Card ref={cardRef} className="custom-card" aria-label="Summary">
        <CardHeader className="h">
          <CardTitle className="t">Title</CardTitle>
        </CardHeader>
        <CardContent className="c">Body</CardContent>
        <CardFooter className="f">Footer</CardFooter>
      </Card>,
    );
    expect(cardRef.current).toHaveClass("yl-card", "custom-card");
    expect(cardRef.current).toHaveAttribute("aria-label", "Summary");
    expect(screen.getByText("Body")).toHaveClass("yl-card__content", "c");
    expect(screen.getByText("Footer")).toHaveClass("yl-card__footer", "f");
  });

  it("supports a content-only card", () => {
    render(
      <Card>
        <CardContent>Only content</CardContent>
      </Card>,
    );
    expect(screen.getByText("Only content")).toBeInTheDocument();
  });

  it("inherits the dark theme", () => {
    renderWithProviders(
      <Card>
        <CardHeader>
          <CardTitle>Dark card</CardTitle>
        </CardHeader>
      </Card>,
      { theme: "dark" },
    );
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(screen.getByRole("heading", { name: "Dark card" })).toBeInTheDocument();
  });
});
