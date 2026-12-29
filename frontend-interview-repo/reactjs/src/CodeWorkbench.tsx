import { useState } from "react";

import counterSource from "./problems/01-counter/Counter.tsx?raw";
import todoSource from "./problems/02-todo-app/TodoApp.tsx?raw";
import accordionSource from "./problems/03-accordion/Accordion.tsx?raw";
import tabsSource from "./problems/04-tabs/Tabs.tsx?raw";
import modalSource from "./problems/05-modal/Modal.tsx?raw";
import searchSource from "./problems/06-debounced-search/DebouncedSearch.tsx?raw";
import infiniteSource from "./problems/07-infinite-list/InfiniteList.tsx?raw";
import tableSource from "./problems/08-paginated-table/PaginatedTable.tsx?raw";
import progressSource from "./problems/09-progress-bar/ProgressBar.tsx?raw";
import ratingSource from "./problems/10-star-rating/StarRating.tsx?raw";
import trafficSource from "./problems/11-traffic-light/TrafficLight.tsx?raw";
import stopwatchSource from "./problems/12-stopwatch/Stopwatch.tsx?raw";
import formSource from "./problems/13-form-validation/FormValidation.tsx?raw";
import cartSource from "./problems/14-shopping-cart/ShoppingCart.tsx?raw";
import typeaheadSource from "./problems/15-typeahead/Typeahead.tsx?raw";
import themeSource from "./problems/16-theme-context/ThemeContext.tsx?raw";
import passwordSource from "./problems/17-password-strength/PasswordStrength.tsx?raw";
import fileSource from "./problems/18-file-upload/FileUpload.tsx?raw";
import stepperSource from "./problems/19-stepper/Stepper.tsx?raw";
import fetchSource from "./problems/20-fetch-abort/FetchAbort.tsx?raw";

type WorkbenchProps = {
  slug: string;
  title: string;
  implementation: string;
  edgeCases: string[];
  pitfalls: string[];
  followUps: string[];
};

const fullSources: Record<string, string> = {
  counter: counterSource,
  "todo-app": todoSource,
  accordion: accordionSource,
  tabs: tabsSource,
  modal: modalSource,
  "debounced-search": searchSource,
  "infinite-list": infiniteSource,
  "paginated-table": tableSource,
  "progress-bar": progressSource,
  "star-rating": ratingSource,
  "traffic-light": trafficSource,
  stopwatch: stopwatchSource,
  "form-validation": formSource,
  "shopping-cart": cartSource,
  typeahead: typeaheadSource,
  "theme-context": themeSource,
  "password-strength": passwordSource,
  "file-upload": fileSource,
  stepper: stepperSource,
  "fetch-abort": fetchSource,
};

export function CodeWorkbench({
  slug,
  title,
  implementation,
  edgeCases,
  pitfalls,
  followUps,
}: WorkbenchProps) {
  const [activeTab, setActiveTab] = useState<"implementation" | "full" | "test" | "edge" | "follow-up">("implementation");
  const [copied, setCopied] = useState(false);

  const testCode = `import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ${title.replace(/[^a-zA-Z0-9]/g, "")} } from "./${title.replace(/[^a-zA-Z0-9]/g, "")}";

test("renders ${title} and handles the primary interaction", async () => {
  const user = userEvent.setup();
  render(<${title.replace(/[^a-zA-Z0-9]/g, "")} />);

  // Locate controls by role/name, not implementation classes.
  expect(screen.getByRole("button")).toBeEnabled();
  await user.keyboard("{Enter}");

  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});`;

  const edgeCode = `// ${title}: production edge-case checklist

${edgeCases.map((item) => `// - ${item}`).join("\n")}

${pitfalls.map((item) => `// Guard: ${item}`).join("\n")}

const hasValidInput = (value: unknown) =>
  typeof value === "string" && value.trim().length > 0;

function safeState<T>(value: T, fallback: T): T {
  return value ?? fallback;
}`;

  const followUpCode = `// Follow-up discussion

${followUps.map((item, index) => `${index + 1}. ${item}`).join("\n")}

// Answer each item by discussing:
// - requirements and state ownership
// - accessibility and keyboard behavior
// - loading, empty, error, and stale states
// - complexity and production scaling`;

  const codeByTab = {
    implementation,
    full: fullSources[slug] ?? implementation,
    test: testCode,
    edge: edgeCode,
    "follow-up": followUpCode,
  };
  const activeCode = codeByTab[activeTab];

  async function copyActiveCode() {
    try {
      await navigator.clipboard.writeText(activeCode);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = activeCode;
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.append(textArea);
      textArea.select();
      document.execCommand("copy");
      textArea.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  }

  return (
    <section className="code-workbench" aria-label={`${title} code workbench`}>
      <div className="workbench-tabs" role="tablist" aria-label="Code views">
        {([
          ["implementation", "Implementation"],
          ["full", "Full source"],
          ["test", "Test"],
          ["edge", "Edge cases"],
          ["follow-up", "Follow-ups"],
        ] as const).map(([tab, label]) => (
          <button
            type="button"
            role="tab"
            key={tab}
            aria-selected={activeTab === tab}
            className={activeTab === tab ? "active" : ""}
            onClick={() => setActiveTab(tab)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="code-header">
        <strong>
          {activeTab === "implementation" && "Key implementation"}
          {activeTab === "full" && "Complete component source"}
          {activeTab === "test" && "Testing example"}
          {activeTab === "edge" && "Edge-case checklist"}
          {activeTab === "follow-up" && "Follow-up discussion"}
        </strong>
        <button type="button" onClick={copyActiveCode} aria-label={`Copy ${activeTab} code`}>
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <pre role="tabpanel" tabIndex={0}>
        <code>{activeCode}</code>
      </pre>
    </section>
  );
}
