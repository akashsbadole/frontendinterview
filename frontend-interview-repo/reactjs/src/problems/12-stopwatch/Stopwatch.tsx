import { useEffect, useRef, useState } from "react";

export function Stopwatch() {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [running, setRunning] = useState(false);
  const startedAtRef = useRef(0);
  const elapsedAtStartRef = useRef(0);

  useEffect(() => {
    if (!running) return;

    const update = () => {
      setElapsedMs(elapsedAtStartRef.current + performance.now() - startedAtRef.current);
    };

    startedAtRef.current = performance.now();
    const intervalId = window.setInterval(update, 100);
    return () => window.clearInterval(intervalId);
  }, [running]);

  function toggle() {
    if (running) elapsedAtStartRef.current = elapsedMs;
    setRunning((current) => !current);
  }

  function reset() {
    setRunning(false);
    elapsedAtStartRef.current = 0;
    setElapsedMs(0);
  }

  const seconds = (elapsedMs / 1000).toFixed(1);

  return (
    <section className="panel">
      <p><output aria-live="off" style={{ fontSize: "32px" }}>{seconds}s</output></p>
      <div className="row">
        <button onClick={toggle}>{running ? "Pause" : "Start"}</button>
        <button onClick={reset}>Reset</button>
      </div>
    </section>
  );
}
