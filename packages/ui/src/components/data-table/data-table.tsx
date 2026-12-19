"use client";

import { useMemo, type ReactNode } from "react";
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";

import { useControllableState } from "../../hooks/use-controllable-state.js";
import { cn } from "../../utils/cn.js";
import { Checkbox } from "../checkbox/checkbox.js";
import { Pagination } from "../pagination/pagination.js";
import { Skeleton } from "../skeleton/skeleton.js";

export type DataTableSortDirection = "asc" | "desc";

export interface DataTableSortState {
  columnId: string;
  direction: DataTableSortDirection;
}

export type DataTableSortValue = string | number | Date | null | undefined;

export interface DataTableColumn<TData> {
  /** Unique column id. Also used as the default field name when `sortValue` is omitted. */
  id: string;
  /** Header content. */
  header: ReactNode;
  /** Render the cell content for a row. */
  cell: (row: TData, rowIndex: number) => ReactNode;
  /** Enable sorting for this column. Defaults to `false`. */
  sortable?: boolean;
  /** First direction when this column becomes active. Defaults to `"asc"`. */
  defaultSortDirection?: DataTableSortDirection;
  /**
   * Derive a comparable value for sorting. When omitted, `row[column.id]` is
   * used if it is a string, number or Date.
   */
  sortValue?: (row: TData) => DataTableSortValue;
  /** Text alignment for header and body cells. Defaults to `"left"`. */
  align?: "left" | "center" | "right";
  /** Optional fixed width (number of pixels or any CSS width). */
  width?: string | number;
  /** Extra class names for body cells in this column. */
  className?: string;
  /** Extra class names for header cells in this column. */
  headerClassName?: string;
}

export interface DataTableProps<TData> {
  /** Rows to display. */
  data: readonly TData[];
  /** Column definitions. */
  columns: readonly DataTableColumn<TData>[];
  /** Stable row id used for selection and React keys. Defaults to the row index. */
  getRowId?: (row: TData, index: number) => string;
  /** Accessible table caption. */
  caption?: string;
  /** Extra class names for the root container. */
  className?: string;
  /** Content shown when there are no rows. Defaults to `"No results."` */
  emptyMessage?: ReactNode;
  /** Show skeleton rows while data is loading. */
  loading?: boolean;
  /** Number of skeleton rows rendered while loading. Defaults to `5`. */
  loadingRows?: number;
  /** Keep the header visible while scrolling vertically. */
  stickyHeader?: boolean;

  /** Controlled sort state. Use `null` for unsorted. */
  sort?: DataTableSortState | null;
  /** Initial sort state when uncontrolled. */
  defaultSort?: DataTableSortState | null;
  /** Called when a column header cycles the sort state. */
  onSortChange?: (sort: DataTableSortState | null) => void;

  /** Render row checkboxes and a page-level select-all checkbox. */
  selectable?: boolean;
  /** Controlled set of selected row ids. */
  selectedRowIds?: ReadonlySet<string>;
  /** Initially selected row ids when uncontrolled. */
  defaultSelectedRowIds?: Iterable<string>;
  /** Called with the next selection set. */
  onSelectionChange?: (selectedRowIds: Set<string>) => void;

  /** Enable pagination. Defaults to `false`. */
  pagination?: boolean;
  /** Rows per page. Defaults to `10`. */
  pageSize?: number;
  /** Controlled current page (1-based). */
  page?: number;
  /** Initial page when uncontrolled. Defaults to `1`. */
  defaultPage?: number;
  /** Called when the page changes. */
  onPageChange?: (page: number) => void;
}

interface IndexedRow<TData> {
  row: TData;
  index: number;
  id: string;
}

const alignClass = (align: DataTableColumn<unknown>["align"]): string | undefined => {
  if (align === "center") return "yl-data-table__cell--center";
  if (align === "right") return "yl-data-table__cell--right";
  return undefined;
};

function readDefaultSortValue<TData>(row: TData, columnId: string): DataTableSortValue {
  const record = row as unknown as Record<string, unknown>;
  const value = record[columnId];
  if (typeof value === "string" || typeof value === "number" || value instanceof Date) {
    return value;
  }
  return null;
}

function compareSortValues(a: Exclude<DataTableSortValue, null | undefined>, b: Exclude<DataTableSortValue, null | undefined>): number {
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: "base" });
}

/**
 * Accessible data table with optional sorting, row selection and pagination.
 * Sorting cycles through ascending → descending → unsorted. In paginated mode,
 * the header checkbox selects all rows on the current page while selections
 * from other pages are preserved.
 */
export function DataTable<TData>({
  data,
  columns,
  getRowId,
  caption,
  className,
  emptyMessage = "No results.",
  loading = false,
  loadingRows = 5,
  stickyHeader = false,
  sort: sortProp,
  defaultSort = null,
  onSortChange,
  selectable = false,
  selectedRowIds: selectedRowIdsProp,
  defaultSelectedRowIds,
  onSelectionChange,
  pagination = false,
  pageSize = 10,
  page: pageProp,
  defaultPage = 1,
  onPageChange,
}: DataTableProps<TData>) {
  const initialSelection = useMemo(
    () => new Set(defaultSelectedRowIds ?? []),
    [defaultSelectedRowIds],
  );

  const [sort, setSort] = useControllableState<DataTableSortState | null>({
    prop: sortProp,
    defaultProp: defaultSort,
    onChange: onSortChange,
  });

  const [selectedRowIds, setSelectedRowIds] = useControllableState<ReadonlySet<string>>({
    prop: selectedRowIdsProp,
    defaultProp: initialSelection,
    onChange: (next) => onSelectionChange?.(new Set(next)),
  });

  const [page, setPage] = useControllableState<number>({
    prop: pageProp,
    defaultProp: Math.max(1, Math.floor(defaultPage)),
    onChange: onPageChange,
  });

  const normalizedPageSize = Math.max(1, Math.floor(pageSize));

  const rows = useMemo<IndexedRow<TData>[]>(
    () =>
      data.map((row, index) => ({
        row,
        index,
        id: getRowId ? getRowId(row, index) : String(index),
      })),
    [data, getRowId],
  );

  const activeSort = useMemo(() => {
    if (!sort) return null;
    const column = columns.find((item) => item.id === sort.columnId);
    return column?.sortable ? sort : null;
  }, [columns, sort]);

  const sortedRows = useMemo<IndexedRow<TData>[]>(() => {
    if (!activeSort) return rows;
    const column = columns.find((item) => item.id === activeSort.columnId);
    if (!column) return rows;

    const direction = activeSort.direction === "asc" ? 1 : -1;
    const valueOf = (row: TData): DataTableSortValue =>
      column.sortValue ? column.sortValue(row) : readDefaultSortValue(row, column.id);

    return [...rows].sort((left, right) => {
      const leftValue = valueOf(left.row);
      const rightValue = valueOf(right.row);
      const leftEmpty = leftValue === null || leftValue === undefined;
      const rightEmpty = rightValue === null || rightValue === undefined;

      if (leftEmpty && rightEmpty) return left.index - right.index;
      if (leftEmpty) return 1;
      if (rightEmpty) return -1;

      const result = compareSortValues(leftValue, rightValue) * direction;
      return result !== 0 ? result : left.index - right.index;
    });
  }, [activeSort, columns, rows]);

  const totalPages = Math.max(1, Math.ceil(sortedRows.length / normalizedPageSize));
  const currentPage = Math.min(Math.max(1, Math.floor(page)), totalPages);
  const pageRows = useMemo(() => {
    if (!pagination) return sortedRows;
    const start = (currentPage - 1) * normalizedPageSize;
    return sortedRows.slice(start, start + normalizedPageSize);
  }, [currentPage, normalizedPageSize, pagination, sortedRows]);

  const allRowIds = useMemo(() => new Set(rows.map((item) => item.id)), [rows]);
  const effectiveSelectedIds = useMemo(() => {
    const next = new Set<string>();
    for (const id of selectedRowIds) {
      if (allRowIds.has(id)) next.add(id);
    }
    return next;
  }, [allRowIds, selectedRowIds]);

  const pageRowIds = pageRows.map((item) => item.id);
  const selectedOnPage = pageRowIds.filter((id) => effectiveSelectedIds.has(id)).length;
  const allPageSelected = pageRows.length > 0 && selectedOnPage === pageRows.length;
  const somePageSelected = selectedOnPage > 0 && !allPageSelected;
  const columnCount = columns.length + (selectable ? 1 : 0);

  const toggleSort = (columnId: string, defaultDirection: DataTableSortDirection) => {
    if (loading) return;
    let next: DataTableSortState | null;
    if (!activeSort || activeSort.columnId !== columnId) {
      next = { columnId, direction: defaultDirection };
    } else if (activeSort.direction === "asc") {
      next = { columnId, direction: "desc" };
    } else {
      next = null;
    }
    setSort(next);
    if (pagination && currentPage !== 1) setPage(1);
  };

  const toggleRow = (id: string) => {
    const next = new Set(effectiveSelectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedRowIds(next);
  };

  const toggleAllOnPage = (checked: boolean) => {
    const next = new Set(effectiveSelectedIds);
    for (const id of pageRowIds) {
      if (checked) next.add(id);
      else next.delete(id);
    }
    setSelectedRowIds(next);
  };

  const rangeStart = sortedRows.length === 0 ? 0 : (currentPage - 1) * normalizedPageSize + 1;
  const rangeEnd = pagination
    ? Math.min(sortedRows.length, currentPage * normalizedPageSize)
    : sortedRows.length;

  const showFooter = !loading && sortedRows.length > 0;

  return (
    <div
      className={cn(
        "yl-data-table",
        stickyHeader && "yl-data-table--sticky",
        className,
      )}
    >
      <div className="yl-data-table__scroll">
        <table className="yl-data-table__table" aria-busy={loading || undefined}>
          {caption ? <caption className="yl-data-table__caption">{caption}</caption> : null}
          <thead>
            <tr>
              {selectable ? (
                <th scope="col" className="yl-data-table__select-cell">
                  <Checkbox
                    aria-label="Select all rows on this page"
                    checked={allPageSelected ? true : somePageSelected ? "indeterminate" : false}
                    onCheckedChange={(checked) => toggleAllOnPage(checked === true)}
                    disabled={loading || pageRows.length === 0}
                  />
                </th>
              ) : null}
              {columns.map((column) => {
                const isSorted = activeSort?.columnId === column.id;
                const ariaSort = isSorted
                  ? activeSort?.direction === "asc"
                    ? "ascending"
                    : "descending"
                  : undefined;
                const widthStyle =
                  column.width === undefined
                    ? undefined
                    : { width: typeof column.width === "number" ? `${column.width}px` : column.width };
                const SortIcon = isSorted
                  ? activeSort?.direction === "asc"
                    ? ArrowUp
                    : ArrowDown
                  : ChevronsUpDown;

                return (
                  <th
                    key={column.id}
                    scope="col"
                    aria-sort={ariaSort}
                    style={widthStyle}
                    className={cn(
                      "yl-data-table__head-cell",
                      alignClass(column.align),
                      column.headerClassName,
                    )}
                  >
                    {column.sortable ? (
                      <button
                        type="button"
                        className="yl-data-table__sort"
                        onClick={() =>
                          toggleSort(column.id, column.defaultSortDirection ?? "asc")
                        }
                        disabled={loading}
                        data-sorted={isSorted ? activeSort?.direction : undefined}
                      >
                        <span>{column.header}</span>
                        <SortIcon className="yl-data-table__sort-icon" aria-hidden="true" />
                      </button>
                    ) : (
                      column.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: Math.max(1, Math.floor(loadingRows)) }, (_, rowIndex) => (
                  <tr key={`skeleton-${rowIndex}`} aria-hidden="true" className="yl-data-table__row--loading">
                    {selectable ? (
                      <td className="yl-data-table__select-cell">
                        <Skeleton className="yl-data-table__skeleton yl-data-table__skeleton--box" />
                      </td>
                    ) : null}
                    {columns.map((column, columnIndex) => (
                      <td key={column.id} className="yl-data-table__cell">
                        <Skeleton
                          className="yl-data-table__skeleton"
                          style={{
                            width: `${55 + ((rowIndex * 17 + columnIndex * 23) % 35)}%`,
                          }}
                        />
                      </td>
                    ))}
                  </tr>
                ))
              : null}

            {!loading && pageRows.length === 0 ? (
              <tr>
                <td colSpan={columnCount} className="yl-data-table__empty-cell">
                  <div className="yl-data-table__empty">{emptyMessage}</div>
                </td>
              </tr>
            ) : null}

            {!loading
              ? pageRows.map((item) => {
                  const isSelected = effectiveSelectedIds.has(item.id);
                  return (
                    <tr
                      key={item.id}
                      className="yl-data-table__row"
                      data-selected={isSelected ? "" : undefined}
                    >
                      {selectable ? (
                        <td className="yl-data-table__select-cell">
                          <Checkbox
                            aria-label={`Select row ${item.id}`}
                            checked={isSelected}
                            onCheckedChange={() => toggleRow(item.id)}
                          />
                        </td>
                      ) : null}
                      {columns.map((column) => (
                        <td
                          key={column.id}
                          className={cn(
                            "yl-data-table__cell",
                            alignClass(column.align),
                            column.className,
                          )}
                        >
                          {column.cell(item.row, item.index)}
                        </td>
                      ))}
                    </tr>
                  );
                })
              : null}
          </tbody>
        </table>
      </div>

      {showFooter ? (
        <div className="yl-data-table__footer">
          <div className="yl-data-table__summary">
            {selectable
              ? `${effectiveSelectedIds.size} of ${sortedRows.length} row(s) selected`
              : `${sortedRows.length} ${sortedRows.length === 1 ? "row" : "rows"}`}
          </div>
          <div className="yl-data-table__footer-end">
            {pagination ? (
              <span className="yl-data-table__range">
                Showing {rangeStart}–{rangeEnd} of {sortedRows.length}
              </span>
            ) : null}
            {pagination ? (
              <Pagination
                page={currentPage}
                totalPages={totalPages}
                onPageChange={(next) => setPage(Math.min(Math.max(1, next), totalPages))}
              />
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
