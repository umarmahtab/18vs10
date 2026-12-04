"use client";
import { useState } from "react";
import Link from "next/link";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import type { Entry } from "@/lib/data";
const columns: ColumnDef<Entry>[] = [
  { accessorKey: "date", header: "Match date" },
  { accessorKey: "player", header: "Batter" },
  { accessorKey: "format", header: "Format" },
  {
    accessorKey: "runs",
    header: "Score",
    cell: (c) => String(c.getValue()) + (c.row.original.out ? "" : "*"),
  },
  {
    accessorKey: "balls",
    header: "Balls",
    cell: (c) => String(c.getValue() ?? "—"),
  },
  { accessorKey: "opposition", header: "Opposition" },
  { accessorKey: "venue", header: "Venue" },
  {
    accessorKey: "result",
    header: "Result",
    cell: (c) => String(c.getValue() ?? "—"),
  },
  {
    id: "source",
    header: "Source",
    cell: (c) => {
      const { id, resultSource } = c.row.original;
      return <>
        <Link href={"/innings/" + encodeURIComponent(id)}>Innings &amp; source</Link>
        {resultSource && <> · <a href={resultSource}>Result check ↗</a></>}
      </>;
    },
  },
];
export function Ledger({ records }: { records: Entry[] }) {
  const [sort, setSort] = useState<SortingState>([{ id: "date", desc: true }]);
  // TanStack supplies mutable table methods. React Compiler must skip this hook.
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: records,
    columns,
    state: { sorting: sort },
    onSortingChange: setSort,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 15, pageIndex: 0 } },
  });
  return (
    <>
      <p className="note">
        {records.length} matching innings · * denotes not out
      </p>
      {records.length ? (
        <>
          <div className="scroll">
            <table className="data">
              <thead>
                {table.getHeaderGroups().map((g) => (
                  <tr key={g.id}>
                    {g.headers.map((h) => (
                      <th
                        key={h.id}
                        aria-sort={
                          h.column.getIsSorted() === "asc"
                            ? "ascending"
                            : h.column.getIsSorted() === "desc"
                              ? "descending"
                              : undefined
                        }
                      >
                        {h.column.getCanSort() ? (
                          <button type="button" onClick={h.column.getToggleSortingHandler()}>
                            {flexRender(h.column.columnDef.header, h.getContext())}{" "}
                            {h.column.getIsSorted() === "asc"
                              ? "↑"
                              : h.column.getIsSorted() === "desc"
                                ? "↓"
                                : "↕"}
                          </button>
                        ) : (
                          flexRender(h.column.columnDef.header, h.getContext())
                        )}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody>
                {table.getRowModel().rows.map((r) => (
                  <tr key={r.original.id}>
                    {r.getVisibleCells().map((c) => (
                      <td key={c.id}>
                        {flexRender(c.column.columnDef.cell, c.getContext())}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pages">
            <button
              type="button"
              disabled={!table.getCanPreviousPage()}
              onClick={() => table.previousPage()}
            >
              Previous
            </button>
            <span>
              {table.getState().pagination.pageIndex + 1} /{" "}
              {Math.max(1, table.getPageCount())}
            </span>
            <button
              type="button"
              disabled={!table.getCanNextPage()}
              onClick={() => table.nextPage()}
            >
              Next
            </button>
          </div>
        </>
      ) : (
        <p className="empty-state">No recorded innings match these filters.</p>
      )}
    </>
  );
}
