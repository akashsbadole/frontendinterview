import Link from "next/link";
import { interviewProblems } from "../../lib/interviewCatalog";

export default function ProblemsIndexPage() {
  return (
    <main className="index-page">
      <header className="index-header">
        <Link href="/">All categories</Link>
        <h1>Interview Problem Index</h1>
      </header>
      <div className="index-grid">
        {interviewProblems.map((problem, index) => (
          <Link className="index-card" href={`/problems/${problem.id}`} key={problem.id}>
            <strong>{String(index + 1).padStart(2, "0")}. {problem.title}</strong>
            <span>{problem.category}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
