import { useState } from "react";

import { Counter } from "./problems/01-counter/Counter";
import { TodoApp } from "./problems/02-todo-app/TodoApp";
import { Accordion } from "./problems/03-accordion/Accordion";
import { Tabs } from "./problems/04-tabs/Tabs";
import { Modal } from "./problems/05-modal/Modal";
import { DebouncedSearch } from "./problems/06-debounced-search/DebouncedSearch";
import { InfiniteList } from "./problems/07-infinite-list/InfiniteList";
import { PaginatedTable } from "./problems/08-paginated-table/PaginatedTable";
import { ProgressBar } from "./problems/09-progress-bar/ProgressBar";
import { StarRating } from "./problems/10-star-rating/StarRating";
import { TrafficLight } from "./problems/11-traffic-light/TrafficLight";
import { Stopwatch } from "./problems/12-stopwatch/Stopwatch";
import { FormValidation } from "./problems/13-form-validation/FormValidation";
import { ShoppingCart } from "./problems/14-shopping-cart/ShoppingCart";
import { Typeahead } from "./problems/15-typeahead/Typeahead";
import { ThemeProvider, ThemeToggle } from "./problems/16-theme-context/ThemeContext";
import { FileUpload } from "./problems/18-file-upload/FileUpload";
import { Stepper } from "./problems/19-stepper/Stepper";
import { FetchAbort } from "./problems/20-fetch-abort/FetchAbort";
import { PasswordStrength } from "./problems/17-password-strength/PasswordStrength";

const problems = [
  ["Counter", Counter],
  ["Todo App", TodoApp],
  ["Accordion", Accordion],
  ["Tabs", Tabs],
  ["Modal", Modal],
  ["Debounced Search", DebouncedSearch],
  ["Infinite List", InfiniteList],
  ["Paginated Table", PaginatedTable],
  ["Progress Bar", ProgressBar],
  ["Star Rating", StarRating],
  ["Traffic Light", TrafficLight],
  ["Stopwatch", Stopwatch],
  ["Form Validation", FormValidation],
  ["Shopping Cart", ShoppingCart],
  ["Typeahead", Typeahead],
  ["Theme Context", ThemeToggle],
  ["Password Strength", PasswordStrength],
  ["File Upload", FileUpload],
  ["Stepper", Stepper],
  ["Fetch and Abort", FetchAbort],
] as const;

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [Problem] = [problems[activeIndex][1]];

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <h1>Frontend Coding Interview</h1>
        <nav aria-label="Problems">
          {problems.map(([label], index) => (
            <button
              key={label}
              className={index === activeIndex ? "active" : ""}
              aria-current={index === activeIndex ? "page" : undefined}
              onClick={() => setActiveIndex(index)}
            >
              {String(index + 1).padStart(2, "0")} - {label}
            </button>
          ))}
        </nav>
      </aside>

      <section className="problem-stage">
        <h2>{problems[activeIndex][0]}</h2>
        <Problem />
      </section>
    </main>
  );
}
