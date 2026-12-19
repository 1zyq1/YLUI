import { useState } from "react";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import {
  DataTable,
  type DataTableColumn,
} from "./data-table.js";
import { renderWithProviders } from "../../test/utils.js";

interface Member {
  id: string;
  name: string;
  role: string;
  commits: number;
  joined: string | null;
}

const members: Member[] = [
  { id: "1", name: "Ada", role: "Admin", commits: 42, joined: "2024-01-10" },
  { id: "2", name: "Linus", role: "Maintainer", commits: 17, joined: null },
  { id: "3", name: "Grace", role: "Engineer", commits: 63, joined: "2023-05-02" },
  { id: "4", name: "Alan", role: "Engineer", commits: 8, joined: "2024-03-22" },
  { id: "5", name: "Margaret", role: "Designer", commits: 31, joined: "2022-11-01" },
];

const columns: DataTableColumn<Member>[] = [
  { id: "name", header: "Name", cell: (row) => row.name, sortable: true },
  { id: "role", header: "Role", cell: (row) => row.role },
  { id: "commits", header: "Commits", cell: (row) => row.commits, sortable: true, align: "right" },
  { id: "joined", header: "Joined", cell: (row) => row.joined ?? "—", sortable: true },
];

const bodyRows = () => screen.getAllByRole("row").slice(1);

const columnValues = (columnIndex: number) =>
  bodyRows().map((row) => within(row).getAllByRole("cell")[columnIndex]?.textContent);

describe("DataTable", () => {
  it("renders caption, headers and rows", () => {
    render(<DataTable data={members} columns={columns} caption="Team members" getRowId={(row) => row.id} />);
    expect(screen.getByRole("table")).toHaveAccessibleName("Team members");
    expect(screen.getAllByRole("columnheader")).toHaveLength(4);
    expect(bodyRows()).toHaveLength(5);
    expect(within(bodyRows()[0] as HTMLElement).getByText("Ada")).toBeInTheDocument();
    expect(screen.getByText("—")).toBeInTheDocument();
  });

  it("sorts through ascending, descending and unsorted states", async () => {
    const user = userEvent.setup();
    const onSortChange = vi.fn();
    render(<DataTable data={members} columns={columns} onSortChange={onSortChange} />);
    const sortButton = screen.getByRole("button", { name: "Name" });
    const nameHeader = screen.getByRole("columnheader", { name: "Name" });

    expect(columnValues(0)).toEqual(["Ada", "Linus", "Grace", "Alan", "Margaret"]);
    await user.click(sortButton);
    expect(columnValues(0)).toEqual(["Ada", "Alan", "Grace", "Linus", "Margaret"]);
    expect(nameHeader).toHaveAttribute("aria-sort", "ascending");
    expect(onSortChange).toHaveBeenLastCalledWith({ columnId: "name", direction: "asc" });
    expect(sortButton).toHaveAttribute("data-sorted", "asc");

    await user.click(sortButton);
    expect(columnValues(0)).toEqual(["Margaret", "Linus", "Grace", "Alan", "Ada"]);
    expect(nameHeader).toHaveAttribute("aria-sort", "descending");

    await user.click(sortButton);
    expect(columnValues(0)).toEqual(["Ada", "Linus", "Grace", "Alan", "Margaret"]);
    expect(nameHeader).not.toHaveAttribute("aria-sort");
    expect(onSortChange).toHaveBeenLastCalledWith(null);
  });

  it("respects defaultSort and keeps null values last in both directions", async () => {
    const user = userEvent.setup();
    render(
      <DataTable
        data={members}
        columns={columns}
        defaultSort={{ columnId: "commits", direction: "desc" }}
      />,
    );
    expect(columnValues(2)).toEqual(["63", "42", "31", "17", "8"]);
    expect(screen.getByRole("columnheader", { name: "Commits" })).toHaveAttribute(
      "aria-sort",
      "descending",
    );

    const joinedButton = screen.getByRole("button", { name: "Joined" });
    await user.click(joinedButton);
    expect(columnValues(3)).toEqual(["2022-11-01", "2023-05-02", "2024-01-10", "2024-03-22", "—"]);
    await user.click(joinedButton);
    expect(columnValues(3)).toEqual(["2024-03-22", "2024-01-10", "2023-05-02", "2022-11-01", "—"]);
  });

  it("supports a custom sortValue and controlled sort state", async () => {
    const user = userEvent.setup();
    const onSortChange = vi.fn();
    const customColumns: DataTableColumn<Member>[] = [
      ...columns,
      {
        id: "initials",
        header: "Name length",
        cell: (row) => row.name.length,
        sortable: true,
        sortValue: (row) => row.name.length,
        defaultSortDirection: "desc",
      },
    ];
    function Controlled() {
      const [sort, setSort] = useState<{ columnId: string; direction: "asc" | "desc" } | null>(null);
      return (
        <DataTable
          data={members}
          columns={customColumns}
          sort={sort}
          onSortChange={(next) => {
            onSortChange(next);
            setSort(next);
          }}
        />
      );
    }
    render(<Controlled />);
    await user.click(screen.getByRole("button", { name: "Name length" }));
    expect(columnValues(4)).toEqual(["8", "5", "5", "4", "3"]);
    expect(onSortChange).toHaveBeenLastCalledWith({ columnId: "initials", direction: "desc" });
  });

  it("supports row selection and page-level select all", async () => {
    const user = userEvent.setup();
    const onSelectionChange = vi.fn();
    render(
      <DataTable
        data={members}
        columns={columns}
        getRowId={(row) => row.id}
        selectable
        onSelectionChange={onSelectionChange}
      />,
    );
    const headerCheckbox = screen.getByRole("checkbox", { name: "Select all rows on this page" });
    expect(headerCheckbox).toHaveAttribute("aria-checked", "false");
    expect(screen.getByText("0 of 5 row(s) selected")).toBeInTheDocument();

    await user.click(screen.getByRole("checkbox", { name: "Select row 1" }));
    expect(screen.getByRole("checkbox", { name: "Select row 1" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(headerCheckbox).toHaveAttribute("aria-checked", "mixed");
    expect(screen.getByText("1 of 5 row(s) selected")).toBeInTheDocument();

    await user.click(headerCheckbox);
    expect(headerCheckbox).toHaveAttribute("aria-checked", "true");
    expect(screen.getByText("5 of 5 row(s) selected")).toBeInTheDocument();
    expect(Array.from((onSelectionChange.mock.calls.at(-1)?.[0] as Set<string>) ?? [])).toHaveLength(5);

    await user.click(headerCheckbox);
    expect(headerCheckbox).toHaveAttribute("aria-checked", "false");
    expect(screen.getByText("0 of 5 row(s) selected")).toBeInTheDocument();
  });

  it("preserves selection across sorting", async () => {
    const user = userEvent.setup();
    render(
      <DataTable
        data={members}
        columns={columns}
        getRowId={(row) => row.id}
        selectable
        defaultSelectedRowIds={["2"]}
      />,
    );
    expect(screen.getByRole("checkbox", { name: "Select row 2" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    await user.click(screen.getByRole("button", { name: "Name" }));
    const sortedRows = bodyRows();
    const linusRow = sortedRows.find((row) => within(row).queryByText("Linus"));
    expect(linusRow).toBeDefined();
    expect(within(linusRow as HTMLElement).getByRole("checkbox")).toHaveAttribute(
      "aria-checked",
      "true",
    );
  });

  it("paginates data and selects rows per page without losing other pages", async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    render(
      <DataTable
        data={members}
        columns={columns}
        getRowId={(row) => row.id}
        selectable
        pagination
        pageSize={2}
        onPageChange={onPageChange}
      />,
    );
    expect(bodyRows()).toHaveLength(2);
    expect(screen.getByText("Showing 1–2 of 5")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Page 3" })).toBeInTheDocument();
    await user.click(screen.getByRole("checkbox", { name: "Select row 1" }));

    await user.click(screen.getByRole("button", { name: "Page 2" }));
    expect(onPageChange).toHaveBeenCalledWith(2);
    await waitFor(() => expect(bodyRows()).toHaveLength(2));
    expect(columnValues(1)).toEqual(["Grace", "Alan"]);
    expect(screen.getByText("Showing 3–4 of 5")).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: "Select all rows on this page" })).toHaveAttribute(
      "aria-checked",
      "false",
    );

    await user.click(screen.getByRole("checkbox", { name: "Select all rows on this page" }));
    expect(screen.getByText("3 of 5 row(s) selected")).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: "Select row 3" })).toHaveAttribute(
      "aria-checked",
      "true",
    );

    await user.click(screen.getByRole("button", { name: "Page 3" }));
    await waitFor(() => expect(columnValues(1)).toEqual(["Margaret"]));
    expect(screen.getByRole("checkbox", { name: "Select all rows on this page" })).toHaveAttribute(
      "aria-checked",
      "false",
    );

    await user.click(screen.getByRole("button", { name: "Name" }));
    await waitFor(() => expect(columnValues(1)).toEqual(["Ada", "Alan"]));
    expect(screen.getByRole("button", { name: "Page 1" })).toHaveAttribute("aria-current", "page");
  });

  it("renders skeleton rows while loading and disables sorting", () => {
    const { container } = render(
      <DataTable data={members} columns={columns} loading loadingRows={3} selectable />,
    );
    expect(screen.getByRole("table")).toHaveAttribute("aria-busy", "true");
    expect(screen.queryByText("Ada")).not.toBeInTheDocument();
    expect(container.querySelectorAll(".yl-data-table__skeleton:not(.yl-data-table__skeleton--box)")).toHaveLength(12);
    expect(screen.getByRole("button", { name: "Name" })).toBeDisabled();
    expect(screen.getByRole("checkbox", { name: "Select all rows on this page" })).toBeDisabled();
    expect(screen.queryByText(/row\(s\) selected/)).not.toBeInTheDocument();
  });

  it("renders an empty state", () => {
    const { rerender } = render(<DataTable data={[]} columns={columns} />);
    expect(screen.getByText("No results.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Name" })).toBeEnabled();
    rerender(<DataTable data={[]} columns={columns} emptyMessage="Nothing here yet" />);
    expect(screen.getByText("Nothing here yet")).toBeInTheDocument();
  });

  it("supports sticky headers, custom classes and dark theme", () => {
    renderWithProviders(
      <DataTable
        data={members}
        columns={columns}
        getRowId={(row) => row.id}
        selectable
        stickyHeader
        className="custom-table"
      />,
      { theme: "dark" },
    );
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    const table = screen.getByRole("table");
    expect(table.closest(".yl-data-table")).toHaveClass("yl-data-table--sticky", "custom-table");
    expect(within(bodyRows()[0] as HTMLElement).getAllByRole("cell")[3]).toHaveClass(
      "yl-data-table__cell--right",
    );
  });
});
