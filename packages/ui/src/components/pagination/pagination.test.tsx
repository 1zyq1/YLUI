import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Pagination, getPaginationItems } from "./pagination.js";
import { renderWithProviders } from "../../test/utils.js";

describe("getPaginationItems", () => {
  it("shows a compact range near the start", () => {
    expect(getPaginationItems(1, 10)).toEqual([1, 2, "ellipsis-end", 10]);
  });

  it("shows both ellipses around the middle", () => {
    expect(getPaginationItems(5, 10)).toEqual([
      1,
      "ellipsis-start",
      4,
      5,
      6,
      "ellipsis-end",
      10,
    ]);
  });

  it("fills a single-page gap instead of rendering an ellipsis", () => {
    expect(getPaginationItems(3, 10)).toEqual([1, 2, 3, 4, "ellipsis-end", 10]);
  });

  it("returns all pages when the total is small", () => {
    expect(getPaginationItems(3, 5)).toEqual([1, 2, 3, 4, 5]);
  });

  it("supports wider sibling windows and hiding edges", () => {
    expect(getPaginationItems(5, 12, 2)).toEqual([1, 2, 3, 4, 5, 6, 7, "ellipsis-end", 12]);
    expect(getPaginationItems(5, 10, 1, false)).toEqual([
      "ellipsis-start",
      4,
      5,
      6,
      "ellipsis-end",
    ]);
  });

  it("clamps out-of-range pages", () => {
    expect(getPaginationItems(0, 10)).toEqual(getPaginationItems(1, 10));
    expect(getPaginationItems(99, 10)).toEqual(getPaginationItems(10, 10));
  });
});

describe("Pagination", () => {
  it("renders page buttons, ellipses and marks the current page", () => {
    render(<Pagination page={5} totalPages={10} />);
    const nav = screen.getByRole("navigation", { name: "Pagination" });
    expect(nav).toHaveClass("yl-pagination");
    expect(screen.getByRole("button", { name: "Page 5" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("button", { name: "Page 4" })).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("button", { name: "Page 1" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Page 10" })).toBeInTheDocument();
    expect(document.querySelectorAll(".yl-pagination__ellipsis")).toHaveLength(2);
  });

  it("calls onPageChange for pages, previous and next", async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    render(<Pagination page={5} totalPages={10} onPageChange={onPageChange} />);
    await user.click(screen.getByRole("button", { name: "Page 6" }));
    await user.click(screen.getByRole("button", { name: "Go to previous page" }));
    await user.click(screen.getByRole("button", { name: "Go to next page" }));
    expect(onPageChange.mock.calls).toEqual([[6], [4], [6]]);
  });

  it("disables previous on the first page and next on the last page", async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    const { rerender } = render(
      <Pagination page={1} totalPages={3} onPageChange={onPageChange} />,
    );
    expect(screen.getByRole("button", { name: "Go to previous page" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Go to next page" })).toBeEnabled();
    await user.click(screen.getByRole("button", { name: "Go to previous page" }));
    await user.click(screen.getByRole("button", { name: "Page 1" }));
    expect(onPageChange).not.toHaveBeenCalled();

    rerender(<Pagination page={3} totalPages={3} onPageChange={onPageChange} />);
    expect(screen.getByRole("button", { name: "Go to next page" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Go to previous page" })).toBeEnabled();
  });

  it("disables every control when disabled", async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    render(<Pagination page={2} totalPages={5} disabled onPageChange={onPageChange} />);
    for (const button of screen.getAllByRole("button")) {
      expect(button).toBeDisabled();
    }
    await user.click(screen.getByRole("button", { name: "Page 3" }));
    expect(onPageChange).not.toHaveBeenCalled();
  });

  it("clamps an invalid page and renders nothing for a single page", () => {
    const { rerender } = render(<Pagination page={99} totalPages={5} />);
    expect(screen.getByRole("button", { name: "Page 5" })).toHaveAttribute("aria-current", "page");
    rerender(<Pagination page={1} totalPages={1} />);
    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
  });

  it("supports hiding arrows, labels, custom class names and dark theme", () => {
    renderWithProviders(
      <Pagination
        page={2}
        totalPages={4}
        showPrevNext={false}
        siblingCount={0}
        previousLabel="Back"
        nextLabel="Forward"
        aria-label="Results pages"
        className="custom-pagination"
      />,
      { theme: "dark" },
    );
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    const nav = screen.getByRole("navigation", { name: "Results pages" });
    expect(nav).toHaveClass("custom-pagination");
    expect(screen.queryByRole("button", { name: "Go to previous page" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Page 2" })).toHaveAttribute("aria-current", "page");
  });

  it("supports keyboard activation", async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    render(<Pagination page={1} totalPages={3} onPageChange={onPageChange} />);
    await user.tab();
    expect(screen.getByRole("button", { name: "Go to previous page" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Page 1" })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole("button", { name: "Page 2" })).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(onPageChange).toHaveBeenCalledWith(2);
  });
});
