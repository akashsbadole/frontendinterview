import { useEffect, useState } from "react";

import { Counter } from "./problems/01-counter/Counter";
import { TodoApp } from "./problems/02-todo-app/TodoApp";
import { Accordion } from "./problems/03-accordion/Accordion";
import { Tabs } from "./problems/04-tabs/Tabs";
import { Modal } from "./problems/05-modal/Modal";
import { DebouncedSearch } from "./problems/06-debounced-search/DebouncedSearch";
import { InfiniteList } from "./problems/07-infinite-list/InfiniteList";
import { PaginatedTable } from "./problems/08-paginated-table/PaginatedTable";
import { ProgressBar } from "./problems/09-progress-bar/ProgressBar";
import { StarRating } from "./problems/10-star-rating/StarRating";
import { TrafficLight } from "./problems/11-traffic-light/TrafficLight";
import { Stopwatch } from "./problems/12-stopwatch/Stopwatch";
import { FormValidation } from "./problems/13-form-validation/FormValidation";
import { ShoppingCart } from "./problems/14-shopping-cart/ShoppingCart";
import { Typeahead } from "./problems/15-typeahead/Typeahead";
import { ThemeToggle } from "./problems/16-theme-context/ThemeContext";
import { FileUpload } from "./problems/18-file-upload/FileUpload";
import { Stepper } from "./problems/19-stepper/Stepper";
import { FetchAbort } from "./problems/20-fetch-abort/FetchAbort";
import { PasswordStrength } from "./problems/17-password-strength/PasswordStrength";
import { problemDetails } from "./problemDetails";
import { seniorInterviewDetails } from "./seniorInterviewDetails";
import { ConceptView } from "./problems/ConceptView";
import { CodeWorkbench } from "./CodeWorkbench";

const EffectsConcept = () => <ConceptView title="Effects and Lifecycle" />;
const CustomHooksConcept = () => <ConceptView title="Custom Hooks" />;
const MemoConcept = () => <ConceptView title="Memoization" />;
const ReducerConcept = () => <ConceptView title="State Reducers" />;
const ErrorBoundaryConcept = () => <ConceptView title="Error Boundaries" />;
const PortalConcept = () => <ConceptView title="Portals" />;
const SuspenseConcept = () => <ConceptView title="Suspense" />;
const TestingConcept = () => <ConceptView title="Testing Strategy" />;
const ReduxConcept = () => <ConceptView title="State Management" />;
const ReconciliationConcept = () => <ConceptView title="Reconciliation" />;
const ClosureConcept = () => <ConceptView title="Closures" />;
const EventLoopConcept = () => <ConceptView title="Event Loop" />;
const PromiseConcept = () => <ConceptView title="Promises" />;
const ThisConcept = () => <ConceptView title="this" />;
const PrototypeConcept = () => <ConceptView title="Prototypes" />;
const ModulesConcept = () => <ConceptView title="Modules" />;
const VarLetConstConcept = () => <ConceptView title="var, let, and const" />;
const EqualityConcept = () => <ConceptView title="JavaScript Equality" />;
const TypeCoercionConcept = () => <ConceptView title="Type Coercion" />;
const ArrayMethodsConcept = () => <ConceptView title="Array Methods" />;
const HoistingConcept = () => <ConceptView title="Hoisting" />;
const ScopeConcept = () => <ConceptView title="Scope and Lexical Scope" />;
const CallApplyBindConcept = () => <ConceptView title="call, apply, and bind" />;
const MapSetConcept = () => <ConceptView title="Map and Set" />;
const WeakRefConcept = () => <ConceptView title="WeakMap and WeakSet" />;
const IteratorsConcept = () => <ConceptView title="Iterators and Generators" />;
const DestructuringConcept = () => <ConceptView title="Destructuring and Spread" />;
const OptionalConcept = () => <ConceptView title="Optional Chaining" />;
const ExecutionContextConcept = () => <ConceptView title="Execution Context" />;
const MicrotasksConcept = () => <ConceptView title="Microtasks and Tasks" />;
const AbortConcept = () => <ConceptView title="AbortController" />;
const MemoryConcept = () => <ConceptView title="Memory and Garbage Collection" />;

const problems = [
  ["counter", "Counter", Counter],
  ["todo-app", "Todo App", TodoApp],
  ["accordion", "Accordion", Accordion],
  ["tabs", "Tabs", Tabs],
  ["modal", "Modal", Modal],
  ["debounced-search", "Debounced Search", DebouncedSearch],
  ["infinite-list", "Infinite List", InfiniteList],
  ["paginated-table", "Paginated Table", PaginatedTable],
  ["progress-bar", "Progress Bar", ProgressBar],
  ["star-rating", "Star Rating", StarRating],
  ["traffic-light", "Traffic Light", TrafficLight],
  ["stopwatch", "Stopwatch", Stopwatch],
  ["form-validation", "Form Validation", FormValidation],
  ["shopping-cart", "Shopping Cart", ShoppingCart],
  ["typeahead", "Typeahead", Typeahead],
  ["theme-context", "Theme Context", ThemeToggle],
  ["password-strength", "Password Strength", PasswordStrength],
  ["file-upload", "File Upload", FileUpload],
  ["stepper", "Stepper", Stepper],
  ["fetch-abort", "Fetch and Abort", FetchAbort],
  ["effects-lifecycle", "Effects and Lifecycle", EffectsConcept],
  ["custom-hooks", "Custom Hooks", CustomHooksConcept],
  ["memoization", "Memoization", MemoConcept],
  ["state-reducer", "State Reducers", ReducerConcept],
  ["error-boundaries", "Error Boundaries", ErrorBoundaryConcept],
  ["portals", "Portals", PortalConcept],
  ["suspense", "React Suspense", SuspenseConcept],
  ["testing-strategy", "Testing Strategy", TestingConcept],
  ["state-management", "State Management", ReduxConcept],
  ["reconciliation", "Reconciliation", ReconciliationConcept],
  ["closures", "Closures", ClosureConcept],
  ["event-loop", "Event Loop", EventLoopConcept],
  ["promises", "Promises", PromiseConcept],
  ["javascript-this", "JavaScript this", ThisConcept],
  ["prototypes", "Prototypes", PrototypeConcept],
  ["modules", "Module Systems", ModulesConcept],
  ["var-let-const", "var, let, and const", VarLetConstConcept],
  ["equality", "JavaScript Equality", EqualityConcept],
  ["coercion", "Type Coercion", TypeCoercionConcept],
  ["array-methods", "Array Methods", ArrayMethodsConcept],
  ["hoisting", "Hoisting", HoistingConcept],
  ["scope", "Scope and Lexical Scope", ScopeConcept],
  ["call-apply-bind", "call, apply, and bind", CallApplyBindConcept],
  ["map-set", "Map and Set", MapSetConcept],
  ["weak-collections", "WeakMap and WeakSet", WeakRefConcept],
  ["iterators-generators", "Iterators and Generators", IteratorsConcept],
  ["destructuring-spread", "Destructuring and Spread", DestructuringConcept],
  ["optional-chaining", "Optional Chaining", OptionalConcept],
  ["execution-context", "Execution Context", ExecutionContextConcept],
  ["microtasks-tasks", "Microtasks and Tasks", MicrotasksConcept],
  ["abort-controller", "AbortController", AbortConcept],
  ["memory-gc", "Memory and Garbage Collection", MemoryConcept],
] as const;

type Difficulty = "Easy" | "Medium" | "Hard";

const easyProblemSlugs = new Set([
  "counter",
  "accordion",
  "progress-bar",
  "password-strength",
  "var-let-const",
  "equality",
  "array-methods",
  "hoisting",
  "destructuring-spread",
  "optional-chaining",
  "map-set",
  "modules",
]);

const hardProblemSlugs = new Set([
  "infinite-list",
  "paginated-table",
  "typeahead",
  "effects-lifecycle",
  "memoization",
  "error-boundaries",
  "suspense",
  "testing-strategy",
  "state-management",
  "execution-context",
  "microtasks-tasks",
  "abort-controller",
  "memory-gc",
]);

function getDifficulty(slug: string): Difficulty {
  if (easyProblemSlugs.has(slug)) return "Easy";
  if (hardProblemSlugs.has(slug)) return "Hard";
  return "Medium";
}

export default function App() {
  const nextAppUrl = import.meta.env.VITE_NEXT_APP_URL;
  const getIndexFromHash = () => {
    const slug = window.location.hash.replace("#/problem/", "");
    const index = problems.findIndex(([problemSlug]) => problemSlug === slug);
    return index >= 0 ? index : 0;
  };

  const [activeIndex, setActiveIndex] = useState(getIndexFromHash);
  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState<"All" | Difficulty>("All");

  useEffect(() => {
    const handleHashChange = () => setActiveIndex(getIndexFromHash());
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const [, label, Problem] = problems[activeIndex];
  const detail = problemDetails[problems[activeIndex][0]];
  const seniorDetail = seniorInterviewDetails[problems[activeIndex][0]];
  const showIndex = window.location.hash === "#/problem-index";

  if (showIndex) {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const filteredProblems = problems
      .map(([slug, problemLabel], index) => ({ slug, problemLabel, index }))
      .filter(({ slug, problemLabel }) => {
        const matchesDifficulty =
          difficultyFilter === "All" || getDifficulty(slug) === difficultyFilter;
        const matchesSearch =
          !normalizedQuery ||
          problemLabel.toLowerCase().includes(normalizedQuery) ||
          slug.includes(normalizedQuery);
        return matchesDifficulty && matchesSearch;
      });

    return (
      <main className="app-shell">
        <a className="skip-link" href="#problem-index-content">Skip to problem index</a>
        <aside className="sidebar">
          <h1>Frontend Coding Interview</h1>
          <a className="index-link" href="#/problem/counter">Open first problem</a>
          {nextAppUrl && (
            <a className="index-link" href={nextAppUrl} target="_blank" rel="noreferrer">
              Open Next.js library
            </a>
          )}
        </aside>
        <section className="problem-stage" id="problem-index-content">
          <h2>React Interview Problem Index</h2>
          <div className="index-search">
            <label htmlFor="react-index-search">Search React interview questions</label>
            <input
              id="react-index-search"
              type="search"
              value={searchQuery}
              placeholder="Try closures, tabs, or promise"
              onChange={(event) => setSearchQuery(event.target.value)}
              aria-describedby="react-index-search-status"
            />
            {searchQuery && (
              <button type="button" onClick={() => setSearchQuery("")}>Clear</button>
            )}
          </div>
          <div className="difficulty-filters" aria-label="Filter by difficulty">
            {(["All", "Easy", "Medium", "Hard"] as const).map((difficulty) => (
              <button
                type="button"
                key={difficulty}
                className={difficultyFilter === difficulty ? "active" : ""}
                aria-pressed={difficultyFilter === difficulty}
                onClick={() => setDifficultyFilter(difficulty)}
              >
                {difficulty}
              </button>
            ))}
          </div>
          <p id="react-index-search-status" className="index-search-status" role="status" aria-live="polite">
            {filteredProblems.length} of {problems.length} questions
          </p>
          <div className="index-grid">
            {filteredProblems.map(({ slug, problemLabel, index }) => (
              <a className="index-card" href={`#/problem/${slug}`} key={slug}>
                <strong>{String(index + 1).padStart(2, "0")}. {problemLabel}</strong>
                <span className={`difficulty-chip difficulty-${getDifficulty(slug).toLowerCase()}`}>
                  {getDifficulty(slug)}
                </span>
              </a>
            ))}
            {filteredProblems.length === 0 && (
              <p className="index-empty">No questions match "{searchQuery}".</p>
            )}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <a className="skip-link" href="#problem-content">Skip to problem</a>
      <aside className="sidebar">
        <h1>Frontend Coding Interview</h1>
        <a className="index-link" href="#/problem-index">View problem index</a>
        {nextAppUrl && (
          <a className="index-link" href={nextAppUrl} target="_blank" rel="noreferrer">
            Open Next.js library
          </a>
        )}
        <nav aria-label="Problems">
          {problems.map(([slug, problemLabel], index) => (
            <a
              key={slug}
              href={`#/problem/${slug}`}
              className={index === activeIndex ? "active" : ""}
              aria-current={index === activeIndex ? "page" : undefined}
            >
              {String(index + 1).padStart(2, "0")} - {problemLabel}
            </a>
          ))}
        </nav>
      </aside>

      <section className="problem-stage" id="problem-content">
        <h2>{label}</h2>
        <div className="problem-layout">
          <section className="demo-column">
            <h3>Runnable demo</h3>
            <Problem />
          </section>

          <article className="explanation-column">
            <h3>Best answer</h3>
            <p>{detail.explanation}</p>
            <p><strong>Senior interview answer:</strong> {seniorDetail.seniorAnswer}</p>
            <p><strong>Complexity:</strong> {seniorDetail.complexity}</p>
            <ul>
              {detail.points.map((point) => <li key={point}>{point}</li>)}
            </ul>

            <h4>Edge cases</h4>
            <ul>
              {seniorDetail.edgeCases.map((item) => <li key={item}>{item}</li>)}
            </ul>

            <h4>Common pitfalls</h4>
            <ul>
              {seniorDetail.pitfalls.map((item) => <li key={item}>{item}</li>)}
            </ul>

            <h4>Likely follow-up questions</h4>
            <ul>
              {seniorDetail.followUps.map((item) => <li key={item}>{item}</li>)}
            </ul>

            <CodeWorkbench
              slug={problems[activeIndex][0]}
              title={label}
              implementation={detail.code}
              edgeCases={seniorDetail.edgeCases}
              pitfalls={seniorDetail.pitfalls}
              followUps={seniorDetail.followUps}
            />
          </article>
        </div>
      </section>
    </main>
  );
}
