import { useEffect, useState } from "react";

function useDebouncedValue<T>(value: T, delay: number) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timerId = window.setTimeout(() => setDebouncedValue(value), delay);
    return () => window.clearTimeout(timerId);
  }, [value, delay]);

  return debouncedValue;
}

const users = ["Asha", "Ravi", "Neha", "Jordan", "Priya"];

export function DebouncedSearch() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, 300);
  const filteredUsers = users.filter((user) =>
    user.toLowerCase().includes(debouncedQuery.trim().toLowerCase())
  );

  return (
    <section className="panel">
      <label htmlFor="debounced-search">Search users</label>
      <input
        id="debounced-search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <p role="status" aria-live="polite">
        {debouncedQuery
          ? `${filteredUsers.length} matching user(s)`
          : "Enter a name"}
      </p>
      <ul>{filteredUsers.map((user) => <li key={user}>{user}</li>)}</ul>
    </section>
  );
}
