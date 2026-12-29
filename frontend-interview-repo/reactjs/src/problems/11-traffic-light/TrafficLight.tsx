import { useEffect, useState } from "react";

type Light = "red" | "yellow" | "green";
const order: Light[] = ["red", "yellow", "green"];
const durations: Record<Light, number> = { red: 3000, yellow: 1000, green: 3000 };

export function TrafficLight() {
  const [active, setActive] = useState<Light>("red");

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      setActive((current) => order[(order.indexOf(current) + 1) % order.length]);
    }, durations[active]);

    return () => window.clearTimeout(timerId);
  }, [active]);

  return (
    <section className="panel">
      <div
        aria-label={`Traffic light is ${active}`}
        style={{
          width: "100px",
          padding: "12px",
          borderRadius: "16px",
          background: "#1f252c",
          display: "grid",
          gap: "10px",
        }}
      >
        {order.map((light) => (
          <div
            key={light}
            aria-hidden="true"
            style={{
              width: "76px",
              height: "76px",
              borderRadius: "50%",
              background: active === light
                ? ({ red: "#ef4444", yellow: "#facc15", green: "#22c55e" } as const)[light]
                : "#4b5563",
            }}
          />
        ))}
      </div>
    </section>
  );
}
