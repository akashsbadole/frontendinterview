"use client";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main>
      <h1>Dashboard unavailable</h1>
      <p>{error.message}</p>
      <button onClick={reset}>Retry</button>
    </main>
  );
}
