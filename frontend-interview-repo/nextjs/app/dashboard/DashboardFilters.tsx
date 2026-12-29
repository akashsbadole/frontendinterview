"use client";

import { useState } from "react";

export function DashboardFilters() {
  const [period, setPeriod] = useState("week");

  return (
    <label>
      Period
      <select value={period} onChange={(event) => setPeriod(event.target.value)}>
        <option value="week">Week</option>
        <option value="month">Month</option>
        <option value="year">Year</option>
      </select>
    </label>
  );
}
