import { useState } from "react";

export function ProgressBar() {
  const [value, setValue] = useState(35);

  return (
    <section className="panel grid">
      <label htmlFor="progress">Progress: {value}%</label>
      <input
        id="progress"
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(event) => setValue(Number(event.target.value))}
      />
      <div
        role="progressbar"
        aria-label="Task progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        style={{
          height: "18px",
          borderRadius: "999px",
          background: "#dfe5ef",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${value}%`,
            height: "100%",
            background: "#3d72c6",
            transition: "width 150ms ease",
          }}
        />
      </div>
    </section>
  );
}
