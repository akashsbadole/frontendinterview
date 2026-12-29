export function ConceptView({ title }: { title: string }) {
  return (
    <section className="panel" aria-labelledby="concept-demo-title">
      <p id="concept-demo-title"><strong>{title}</strong></p>
      <p>This is a conceptual interview drill. Review the explanation, answer the edge cases verbally, and sketch or implement the code sample.</p>
      <ol>
        <li>State the requirements and assumptions.</li>
        <li>Explain the lifecycle or data flow.</li>
        <li>Identify failure, accessibility, and performance concerns.</li>
      </ol>
    </section>
  );
}
