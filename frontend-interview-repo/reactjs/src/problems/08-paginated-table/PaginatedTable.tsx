import { useMemo, useState } from "react";

type Row = { id: number; name: string; role: string };
type SortDirection = "asc" | "desc";

const rows: Row[] = [
  { id: 1, name: "Asha", role: "Engineer" },
  { id: 2, name: "Ravi", role: "Designer" },
  { id: 3, name: "Neha", role: "Manager" },
  { id: 4, name: "Jordan", role: "Engineer" },
  { id: 5, name: "Priya", role: "QA" },
  { id: 6, name: "Leo", role: "Support" },
];

export function PaginatedTable() {
  const [page, setPage] = useState(1);
  const [sortKey, setSortKey] = useState<keyof Row>("name");
  const [direction, setDirection] = useState<SortDirection>("asc");
  const pageSize = 2;

  const sortedRows = useMemo(() => {
    return [...rows].sort((left, right) => {
      const comparison = String(left[sortKey]).localeCompare(String(right[sortKey]));
      return direction === "asc" ? comparison : -comparison;
    });
  }, [sortKey, direction]);

  const pageCount = Math.ceil(sortedRows.length / pageSize);
  const visibleRows = sortedRows.slice((page - 1) * pageSize, page * pageSize);

  function sort(key: keyof Row) {
    if (sortKey === key) {
      setDirection((current) => current === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setDirection("asc");
    }
  }

  return (
    <section className="panel">
      <table>
        <thead>
          <tr>
            <th><button onClick={() => sort("name")}>Name</button></th>
            <th><button onClick={() => sort("role")}>Role</button></th>
          </tr>
        </thead>
        <tbody>
          {visibleRows.map((row) => (
            <tr key={row.id}>
              <td>{row.name}</td>
              <td>{row.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="row">
        <button disabled={page === 1} onClick={() => setPage((value) => value - 1)}>Previous</button>
        <span>Page {page} of {pageCount}</span>
        <button disabled={page === pageCount} onClick={() => setPage((value) => value + 1)}>Next</button>
      </div>
    </section>
  );
}
