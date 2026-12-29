import ProblemSearch from "./ProblemSearch";

export default function HomePage() {
  const reactAppUrl = process.env.NEXT_PUBLIC_REACT_APP_URL;

  return (
    <main className="index-page">
      <header className="index-header">
        <p className="eyebrow">Technical Interview Preparation</p>
        <h1>Frontend, React.js, and Next.js Problem Index</h1>
        <p>Choose a problem to view the explanation and interview-ready code.</p>
        {reactAppUrl && (
          <a className="cross-project-link" href={reactAppUrl} target="_blank" rel="noreferrer">
            Open React.js interview app
          </a>
        )}
      </header>
      <ProblemSearch />
    </main>
  );
}
