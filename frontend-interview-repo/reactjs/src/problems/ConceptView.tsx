import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";

type ConceptViewProps = { title: string };

function CounterHookDemo() {
  const [count, setCount] = useState(0);
  return (
    <div className="concept-demo-row">
      <strong>{count}</strong>
      <button type="button" onClick={() => setCount((value) => value + 1)}>Run hook action</button>
      <button type="button" onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

function PromiseDemo() {
  const [status, setStatus] = useState("Idle");

  async function runPromises() {
    setStatus("Running...");
    await Promise.all([
      Promise.resolve("User"),
      Promise.resolve("Orders"),
    ]);
    setStatus("Promise.all completed");
  }

  return (
    <div className="concept-demo-column">
      <button type="button" onClick={runPromises}>Run Promise.all</button>
      <output role="status" aria-live="polite">{status}</output>
    </div>
  );
}

function EventLoopDemo() {
  const [steps, setSteps] = useState<string[]>([]);

  function run() {
    setSteps(["sync"]);
    Promise.resolve().then(() => setSteps((current) => [...current, "microtask"]));
    setTimeout(() => setSteps((current) => [...current, "task"]), 0);
  }

  return (
    <div className="concept-demo-column">
      <button type="button" onClick={run}>Run event loop</button>
      <ol aria-label="Event loop output">{steps.map((step, index) => <li key={`${step}-${index}`}>{step}</li>)}</ol>
    </div>
  );
}

function ReducerDemo() {
  const [count, setCount] = useState(0);
  function dispatch(action: "increment" | "decrement" | "reset") {
    setCount((state) => {
      if (action === "increment") return state + 1;
      if (action === "decrement") return state - 1;
      return 0;
    });
  }

  return (
    <div className="concept-demo-row">
      <strong>{count}</strong>
      <button type="button" onClick={() => dispatch("decrement")}>-</button>
      <button type="button" onClick={() => dispatch("increment")}>+</button>
      <button type="button" onClick={() => dispatch("reset")}>Reset</button>
    </div>
  );
}

function MapSetDemo() {
  const names = useMemo(() => [...new Set(["Asha", "Ravi", "Asha"])], []);
  const byId = useMemo(() => new Map([[1, "Asha"], [2, "Ravi"]]), []);

  return (
    <div className="concept-demo-column">
      <p>Set values: {names.join(", ")}</p>
      <p>Map value for ID 2: {byId.get(2)}</p>
    </div>
  );
}

function ArrayMethodsDemo() {
  const users = [
    { name: "Asha", active: true },
    { name: "Ravi", active: false },
  ];
  const activeNames = users.filter((user) => user.active).map((user) => user.name);
  const hasInactive = users.some((user) => !user.active);

  return (
    <div className="concept-demo-column">
      <p>Active names: {activeNames.join(", ")}</p>
      <p>Has inactive user: {String(hasInactive)}</p>
    </div>
  );
}

function PortalDemo() {
  const [open, setOpen] = useState(false);
  const portalRoot = document.getElementById("modal-root") ?? document.body;

  return (
    <div className="concept-demo-column">
      <button type="button" onClick={() => setOpen((value) => !value)}>
        {open ? "Close portal" : "Open portal"}
      </button>
      {open &&
        createPortal(
          <aside className="concept-portal" role="dialog" aria-label="Portal example">
            <strong>Rendered through a React portal</strong>
            <button type="button" onClick={() => setOpen(false)}>Close</button>
          </aside>,
          portalRoot
        )}
    </div>
  );
}

function ClosuresDemo() {
  const [count, setCount] = useState(0);
  function makeCounter() {
    let capturedValue = 0;
    return () => {
      capturedValue += 1;
      return capturedValue;
    };
  }

  const [counter] = useState(makeCounter);

  return (
    <div className="concept-demo-row">
      <strong>Captured value: {count}</strong>
      <button type="button" onClick={() => setCount(counter())}>Call closure</button>
    </div>
  );
}

function MemoDemo() {
  const [numbers] = useState([1, 2, 3, 4, 5]);
  const [limit, setLimit] = useState(3);
  const total = useMemo(() => numbers.filter((number) => number <= limit).reduce((sum, number) => sum + number, 0), [numbers, limit]);

  return (
    <div className="concept-demo-column">
      <label>
        Limit
        <input type="range" min="1" max="5" value={limit} onChange={(event) => setLimit(Number(event.target.value))} />
      </label>
      <output>Memoized total: {total}</output>
    </div>
  );
}

function EffectDemo() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="concept-demo-column">
      <output role="status" aria-live="off">Effect ran: {seconds}s</output>
    </div>
  );
}

function EqualityDemo() {
  return (
    <div className="concept-demo-column">
      <p><code>1 === "1"</code>: {String((1 as unknown) === ("1" as unknown))}</p>
      <p><code>[] === []</code>: {String(([] as unknown) === ([] as unknown))}</p>
      <p><code>Object.is(NaN, NaN)</code>: {String(Object.is(NaN, NaN))}</p>
    </div>
  );
}

function IteratorsDemo() {
  function* range(start: number, end: number) {
    for (let value = start; value <= end; value += 1) yield value;
  }

  return (
    <div className="concept-demo-column">
      <p>{[...range(1, 5)].join(" → ")}</p>
    </div>
  );
}

function TextDemo({ title }: ConceptViewProps) {
  const [copiedTitle, setCopiedTitle] = useState("");
  return (
    <div className="concept-demo-column">
      <p><strong>{title}</strong> is demonstrated in the explanation and code panel.</p>
      <button type="button" onClick={() => setCopiedTitle(title)}>Mark as reviewed</button>
      {copiedTitle && <output role="status">Reviewed: {copiedTitle}</output>}
    </div>
  );
}

export function ConceptView({ title }: ConceptViewProps) {
  let demo: React.ReactNode;

  if (title === "Closures") demo = <ClosuresDemo />;
  else if (title === "Event Loop") demo = <EventLoopDemo />;
  else if (title === "Promises") demo = <PromiseDemo />;
  else if (title === "State Reducers") demo = <ReducerDemo />;
  else if (title === "Memoization") demo = <MemoDemo />;
  else if (title === "Effects and Lifecycle") demo = <EffectDemo />;
  else if (title === "Map and Set") demo = <MapSetDemo />;
  else if (title === "Array Methods") demo = <ArrayMethodsDemo />;
  else if (title === "JavaScript Equality") demo = <EqualityDemo />;
  else if (title === "Iterators and Generators") demo = <IteratorsDemo />;
  else if (title === "Portals") demo = <PortalDemo />;
  else if (title === "Custom Hooks") demo = <CounterHookDemo />;
  else demo = <TextDemo title={title} />;

  return (
    <section className="panel concept-panel" aria-labelledby="concept-demo-title">
      <h3 id="concept-demo-title">{title}</h3>
      <p className="concept-instruction">Run the example, inspect the behavior, and connect it to the explanation.</p>
      {demo}
    </section>
  );
}
