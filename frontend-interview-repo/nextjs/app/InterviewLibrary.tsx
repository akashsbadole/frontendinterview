"use client";

import { useMemo, useState } from "react";
import { interviewProblems } from "../lib/interviewCatalog";

const categories = ["All", "JavaScript", "React", "Next.js", "HTML/CSS"] as const;

export default function InterviewLibrary() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(interviewProblems[0].id);
  const [copied, setCopied] = useState(false);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return interviewProblems.filter((problem) =>
      (category === "All" || problem.category === category) &&
      (!normalized ||
        problem.title.toLowerCase().includes(normalized) ||
        problem.explanation.toLowerCase().includes(normalized))
    );
  }, [category, query]);

  const selected = filtered.find((problem) => problem.id === selectedId) ?? filtered[0];

  async function copyCode(code: string) {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  }

  return (
    <main className="library">
      <aside className="library-sidebar">
        <div className="brand">
          <span>Frontend</span>
          <strong>Interview Library</strong>
        </div>

        <label className="search-label" htmlFor="problem-search">Search problems</label>
        <input
          id="problem-search"
          className="search"
          value={query}
          placeholder="Example: debounce"
          onChange={(event) => setQuery(event.target.value)}
        />

        <div className="filters" aria-label="Categories">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "filter active" : "filter"}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <nav className="problem-list" aria-label="Interview problems">
          {filtered.map((problem) => (
            <button
              key={problem.id}
              className={selected?.id === problem.id ? "problem active" : "problem"}
              onClick={() => setSelectedId(problem.id)}
            >
              <span>{problem.title}</span>
              <small>{problem.difficulty}</small>
            </button>
          ))}
        </nav>
      </aside>

      {selected ? (
        <article className="detail">
          <header className="detail-header">
            <div>
              <p className="eyebrow">{selected.category}</p>
              <h1>{selected.title}</h1>
            </div>
            <span className={`difficulty ${selected.difficulty.toLowerCase()}`}>{selected.difficulty}</span>
          </header>

          <section className="explanation">
            <h2>Best answer</h2>
            <p>{selected.explanation}</p>
            <ul>
              {selected.talkingPoints.map((point) => <li key={point}>{point}</li>)}
            </ul>
            {selected.reactFile && (
              <p className="source-file">
                Full runnable React example: <code>{selected.reactFile}</code>
              </p>
            )}
          </section>

          <section className="code-panel">
            <div className="code-header">
              <span>Code</span>
              <button onClick={() => copyCode(selected.code)}>{copied ? "Copied" : "Copy"}</button>
            </div>
            <pre><code>{selected.code}</code></pre>
          </section>
        </article>
      ) : (
        <article className="detail empty">No matching interview problems.</article>
      )}
    </main>
  );
}
