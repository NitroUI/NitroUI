import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DataTable } from "./DataTable";

type Row = { id: number; name: string };

const data: Row[] = [
  { id: 1, name: "Beta" },
  { id: 2, name: "Alpha" },
];

const columns = [{ key: "name" as const, header: "Name", sortable: true }];

describe("DataTable", () => {
  it("sorts rows when a sortable header is clicked", () => {
    render(<DataTable<Row> rowKey="id" data={data} columns={columns} pagination={false} />);

    fireEvent.click(screen.getByRole("button", { name: "Name" }));

    expect(screen.getAllByRole("cell").map((cell) => cell.textContent)).toEqual(["Alpha", "Beta"]);
  });

  it("tracks selected rows", () => {
    render(
      <DataTable<Row> rowKey="id" data={data} columns={columns} selectable pagination={false} />,
    );

    const rowCheckboxes = screen.getAllByRole("checkbox").slice(1);
    fireEvent.click(rowCheckboxes[0]);

    expect(screen.getByText("1 selected")).toBeInTheDocument();
  });

  it("renders the empty message", () => {
    render(
      <DataTable<Row>
        data={[]}
        columns={columns}
        emptyMessage="Nothing to see here."
        pagination={false}
      />,
    );

    expect(screen.getByText("Nothing to see here.")).toBeInTheDocument();
  });
});
