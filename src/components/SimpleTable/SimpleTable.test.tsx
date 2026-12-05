import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SimpleTable } from "./SimpleTable";

const columns = [{ key: "name" as const, header: "Name" }];

describe("SimpleTable", () => {
  it("renders headers and rows", () => {
    render(<SimpleTable columns={columns} rows={[{ name: "Alpha" }]} />);

    expect(screen.getByRole("columnheader", { name: "Name" })).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: "Alpha" })).toBeInTheDocument();
  });

  it("renders the empty message", () => {
    render(<SimpleTable columns={columns} rows={[]} emptyMessage="Nothing here." />);

    expect(screen.getByText("Nothing here.")).toBeInTheDocument();
  });
});
