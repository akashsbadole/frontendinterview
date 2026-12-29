import { useState } from "react";

const sections = [
  { id: "html", title: "HTML", content: "Semantic, accessible document structure." },
  { id: "css", title: "CSS", content: "Layout, responsive design, and visual state." },
  { id: "js", title: "JavaScript", content: "Language semantics, browser APIs, and async behavior." },
];

export function Accordion() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section className="panel">
      {sections.map((section) => {
        const open = openId === section.id;
        return (
          <div key={section.id}>
            <h3>
              <button
                aria-expanded={open}
                aria-controls={`${section.id}-content`}
                onClick={() => setOpenId(open ? null : section.id)}
              >
                {section.title}
              </button>
            </h3>
            <div id={`${section.id}-content`} hidden={!open}>
              {section.content}
            </div>
          </div>
        );
      })}
    </section>
  );
}
