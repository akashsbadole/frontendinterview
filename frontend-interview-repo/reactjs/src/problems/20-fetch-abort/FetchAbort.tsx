import { useEffect, useState } from "react";

export function FetchAbort() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("Idle");

  useEffect(() => {
    if (!query.trim()) {
      setStatus("Idle");
      return;
    }

    const controller = new AbortController();
    setStatus("Loading...");

    const timerId = window.setTimeout(() => {
      setStatus(`No API configured for "${query}". Request would use AbortController.`);
    }, 500);

    return () => {
      window.clearTimeout(timerId);
      controller.abort();
    };
  }, [query]);

  return (
    <section className="panel grid">
      <label htmlFor="fetch-query">Query</label>
      <input
        id="fetch-query"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <p role="status">{status}</p>
    </section>
  );
}
