"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { interviewProblems } from "../lib/interviewCatalog";

const categories = ["All", "JavaScript", "React", "Next.js", "HTML/CSS"] as const;

export default function InterviewLibrary({ initialId }: { initialId?: string }) {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(
    initialId && interviewProblems.some((problem) => problem.id === initialId)
      ? initialId
      : interviewProblems[0].id
  );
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
  const seniorGuidance = selected?.category === "JavaScript"
    ? {
        complexity: "State the average and worst-case complexity, recursion depth, memory usage, and mutation behavior.",
        edgeCases: ["Invalid or empty input", "Duplicate values", "Large collections", "Asynchronous failure or cancellation"],
      }
    : selected?.category === "React"
      ? {
          complexity: "Account for state updates, array/list work, re-renders, subscriptions, and DOM or API cost.",
          edgeCases: ["Empty/loading/error states", "Rapid repeated events", "Unmount and stale callbacks", "Keyboard and assistive technology"],
        }
      : selected?.category === "Next.js"
        ? {
            complexity: "Consider server cost, client bundle, cache behavior, streaming boundaries, and request or database latency.",
            edgeCases: ["Authentication and authorization", "Cache invalidation", "Hydration mismatch", "Not found and failure states"],
          }
        : {
            complexity: "Consider layout, paint, browser support, accessibility, and responsive behavior.",
            edgeCases: ["Mobile viewport", "Zoom and font scaling", "Keyboard navigation", "High contrast and reduced motion"],
          };

  async function copyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = code;
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.append(textArea);
      textArea.select();
      document.execCommand("copy");
      textArea.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  }

  return (
    <main className="library">
      <a className="skip-link" href="#problem-content">Skip to problem</a>
      <aside className="library-sidebar">
        <div className="brand">
          <span>Frontend</span>
          <strong>Interview Library</strong>
        </div>
        <Link className="index-link" href="/problems">View all problem links</Link>

        <label className="search-label" htmlFor="problem-search">Search problems</label>
        <input
          id="problem-search"
          className="search"
          value={query}
          placeholder="Example: debounce"
          onChange={(event) => setQuery(event.target.value)}
          aria-describedby="problem-search-status"
        />
        <p id="problem-search-status" className="sr-only" aria-live="polite">
          {filtered.length} matching interview problems
        </p>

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
            <Link
              key={problem.id}
              href={`/problems/${problem.id}`}
              className={selected?.id === problem.id ? "problem active" : "problem"}
            >
              <span>{problem.title}</span>
              <small>{problem.difficulty}</small>
            </Link>
          ))}
        </nav>
      </aside>

      {selected ? (
        <article className="detail" id="problem-content">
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
            <p><strong>Senior interview framing:</strong> Explain the requirements, define ownership of data and state, validate the edge cases, then discuss complexity and production trade-offs before code.</p>
            <p><strong>Complexity and cost:</strong> {seniorGuidance.complexity}</p>
            <h3>Edge cases and production concerns</h3>
            <ul>
              {seniorGuidance.edgeCases.map((item) => <li key={item}>{item}</li>)}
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
              <button onClick={() => copyCode(selected.code)} aria-label="Copy interview code">
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? "Interview code copied" : ""}
            </span>
            <pre><code>{selected.code}</code></pre>
          </section>
        </article>
      ) : (
        <article className="detail empty">No matching interview problems.</article>
      )}
    </main>
  );
}
