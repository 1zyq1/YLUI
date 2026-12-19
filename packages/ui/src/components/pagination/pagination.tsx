import { forwardRef, type HTMLAttributes } from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";

import { cn } from "../../utils/cn.js";

export type PaginationItem = number | "ellipsis-start" | "ellipsis-end";

/**
 * Build the sequence of page numbers and ellipses for a paginator.
 * Pages immediately around `page` are always visible; leading and trailing
 * pages are included when `showEdges` is true. A single missing page in a gap
 * is shown as a number instead of an ellipsis.
 */
export function getPaginationItems(
  page: number,
  totalPages: number,
  siblingCount = 1,
  showEdges = true,
): PaginationItem[] {
  const total = Math.max(1, Math.floor(totalPages));
  const current = Math.min(Math.max(1, Math.floor(page)), total);
  const siblings = Math.max(0, Math.floor(siblingCount));

  const visible = new Set<number>();
  if (showEdges) {
    visible.add(1);
    visible.add(total);
  }
  for (let p = Math.max(1, current - siblings); p <= Math.min(total, current + siblings); p += 1) {
    visible.add(p);
  }

  const sorted = Array.from(visible).sort((a, b) => a - b);
  const items: PaginationItem[] = [];
  let previous = 0;

  for (const p of sorted) {
    const gap = p - previous - 1;
    if (gap === 1) {
      items.push(previous + 1);
    } else if (gap > 1) {
      items.push(p === total ? "ellipsis-end" : "ellipsis-start");
    }
    items.push(p);
    previous = p;
  }

  if (previous < total) {
    items.push("ellipsis-end");
  }

  return items;
}

export interface PaginationProps extends HTMLAttributes<HTMLElement> {
  /** Current page, starting at 1. Out-of-range values are clamped for display. */
  page: number;
  /** Total number of pages. The component renders nothing when below 2. */
  totalPages: number;
  /** Called with the requested page when a different page is activated. */
  onPageChange?: (page: number) => void;
  /** Number of page buttons shown on each side of the current page. Defaults to `1`. */
  siblingCount?: number;
  /** Always show the first and last page. Defaults to `true`. */
  showEdges?: boolean;
  /** Show previous and next arrow buttons. Defaults to `true`. */
  showPrevNext?: boolean;
  /** Disable all controls. */
  disabled?: boolean;
  /** Accessible label for the previous button. */
  previousLabel?: string;
  /** Accessible label for the next button. */
  nextLabel?: string;
}

/**
 * Page navigation for long result sets. The component is presentational and
 * Server Component compatible: control the current page from state or the URL.
 */
export const Pagination = forwardRef<HTMLElement, PaginationProps>(function Pagination(
  {
    className,
    page,
    totalPages,
    onPageChange,
    siblingCount = 1,
    showEdges = true,
    showPrevNext = true,
    disabled = false,
    previousLabel = "Go to previous page",
    nextLabel = "Go to next page",
    "aria-label": ariaLabel = "Pagination",
    ...props
  },
  ref,
) {
  const total = Math.max(1, Math.floor(totalPages));
  if (total <= 1) return null;

  const current = Math.min(Math.max(1, Math.floor(page)), total);
  const items = getPaginationItems(current, total, siblingCount, showEdges);

  const goTo = (target: number) => {
    if (disabled || target === current || target < 1 || target > total) return;
    onPageChange?.(target);
  };

  return (
    <nav
      ref={ref}
      aria-label={ariaLabel}
      className={cn("yl-pagination", className)}
      {...props}
    >
      <ul className="yl-pagination__list">
        {showPrevNext ? (
          <li className="yl-pagination__item">
            <button
              type="button"
              className="yl-pagination__button yl-pagination__button--nav"
              onClick={() => goTo(current - 1)}
              disabled={disabled || current === 1}
              aria-label={previousLabel}
            >
              <ChevronLeft aria-hidden="true" />
            </button>
          </li>
        ) : null}

        {items.map((item, index) =>
          typeof item === "number" ? (
            <li key={`page-${item}`} className="yl-pagination__item">
              <button
                type="button"
                className="yl-pagination__button"
                onClick={() => goTo(item)}
                disabled={disabled}
                aria-label={`Page ${item}`}
                aria-current={item === current ? "page" : undefined}
              >
                {item}
              </button>
            </li>
          ) : (
            <li key={`${item}-${index}`} className="yl-pagination__item">
              <span className="yl-pagination__ellipsis" aria-hidden="true">
                <MoreHorizontal />
              </span>
            </li>
          ),
        )}

        {showPrevNext ? (
          <li className="yl-pagination__item">
            <button
              type="button"
              className="yl-pagination__button yl-pagination__button--nav"
              onClick={() => goTo(current + 1)}
              disabled={disabled || current === total}
              aria-label={nextLabel}
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </li>
        ) : null}
      </ul>
    </nav>
  );
});
