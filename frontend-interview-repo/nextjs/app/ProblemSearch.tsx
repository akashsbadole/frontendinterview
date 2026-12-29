"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { interviewProblems } from "../lib/interviewCatalog";

export default function ProblemSearch() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All");

  const filteredProblems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return interviewProblems.filter((problem) =>
      (category === "All" || problem.category === category) &&
      (difficulty === "All" || problem.difficulty === difficulty) &&
      (!normalized ||
        problem.title.toLowerCase().includes(normalized) ||
        problem.id.includes(normalized) ||
        problem.explanation.toLowerCase().includes(normalized) ||
        problem.talkingPoints.some((point) => point.toLowerCase().includes(normalized)))
    );
  }, [category, difficulty, query]);

  const categories = ["All", "JavaScript", "React", "Next.js", "HTML/CSS"];
  const difficulties = ["All", "Easy", "Medium", "Hard"];

  return (
    <div className="problem-search-shell">
      <div className="index-search">
        <label htmlFor="next-index-search">Search interview questions</label>
        <input
          id="next-index-search"
          type="search"
          value={query}
          placeholder="Try debounce, caching, accessibility"
          onChange={(event) => setQuery(event.target.value)}
          aria-describedby="next-index-search-status"
        />
        {query && <button type="button" onClick={() => setQuery("")}>Clear</button>}
      </div>

      <div className="difficulty-filters" aria-label="Filter by difficulty">
        {difficulties.map((item) => (
          <button
            type="button"
            key={item}
            className={difficulty === item ? "active" : ""}
            aria-pressed={difficulty === item}
            onClick={() => setDifficulty(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="filters" aria-label="Search categories">
        {categories.map((item) => (
          <button
            type="button"
            key={item}
            className={category === item ? "filter active" : "filter"}
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <p id="next-index-search-status" className="index-search-status" role="status" aria-live="polite">
        {filteredProblems.length} of {interviewProblems.length} questions
      </p>

      {categories.filter((item) => item !== "All").map((item) => {
        const categoryProblems = filteredProblems.filter((problem) => problem.category === item);
        if (category !== "All" && category !== item) return null;
        if (categoryProblems.length === 0) return null;

        return (
          <section className="index-section" key={item}>
            <h2>{item}</h2>
            <div className="index-grid">
              {categoryProblems.map((problem) => (
                <Link className="index-card" href={`/problems/${problem.id}`} key={problem.id}>
                  <strong>{problem.title}</strong>
                  <span>{problem.difficulty}</span>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      {filteredProblems.length === 0 && (
        <p className="index-empty">No questions match "{query}".</p>
      )}
    </div>
  );
}
