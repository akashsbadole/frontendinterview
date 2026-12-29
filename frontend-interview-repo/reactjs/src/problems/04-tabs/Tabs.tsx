import { KeyboardEvent, useState } from "react";

const tabs = [
  { id: "profile", label: "Profile", content: "Profile settings" },
  { id: "security", label: "Security", content: "Password and MFA" },
  { id: "billing", label: "Billing", content: "Invoices and plans" },
];

export function Tabs() {
  const [activeId, setActiveId] = useState(tabs[0].id);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | undefined;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;

    if (nextIndex !== undefined) {
      event.preventDefault();
      const nextId = tabs[nextIndex].id;
      setActiveId(nextId);
      document.getElementById(`tab-${nextId}`)?.focus();
    }
  }

  return (
    <section className="panel">
      <div role="tablist" aria-label="Account settings">
        {tabs.map((tab, index) => (
          <button
            id={`tab-${tab.id}`}
            key={tab.id}
            role="tab"
            aria-selected={activeId === tab.id}
            aria-controls={`panel-${tab.id}`}
            tabIndex={activeId === tab.id ? 0 : -1}
            onClick={() => setActiveId(tab.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map((tab) => (
        <div
          id={`panel-${tab.id}`}
          key={tab.id}
          role="tabpanel"
          aria-labelledby={`tab-${tab.id}`}
          hidden={activeId !== tab.id}
        >
          {tab.content}
        </div>
      ))}
    </section>
  );
}
