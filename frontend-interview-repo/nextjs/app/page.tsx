import { interviewProblems } from "../lib/interviewCatalog";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="index-page">
      <header className="index-header">
        <p className="eyebrow">Technical Interview Preparation</p>
        <h1>Frontend, React.js, and Next.js Problem Index</h1>
        <p>Choose a problem to view the explanation and interview-ready code.</p>
      </header>

      {(["JavaScript", "React", "Next.js", "HTML/CSS"] as const).map((category) => (
        <section className="index-section" key={category}>
          <h2>{category}</h2>
          <div className="index-grid">
            {interviewProblems.filter((problem) => problem.category === category).map((problem) => (
              <Link className="index-card" href={`/problems/${problem.id}`} key={problem.id}>
                <strong>{problem.title}</strong>
                <span>{problem.difficulty}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
