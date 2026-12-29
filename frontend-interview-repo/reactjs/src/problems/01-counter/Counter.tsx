import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <section className="panel">
      <p>Count: <output aria-live="polite" data-testid="count">{count}</output></p>
      <div className="row">
        <button onClick={() => setCount((value) => value - 1)}>Decrease</button>
        <button onClick={() => setCount((value) => value + 1)}>Increase</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </section>
  );
}
