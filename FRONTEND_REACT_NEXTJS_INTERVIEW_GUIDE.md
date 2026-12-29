# Frontend Developer, React.js, and Next.js Technical Interview Guide

This guide contains concise explanations, "best answer" structures, and interview coding solutions.
Use React + TypeScript examples unless otherwise stated.

## 1. How to Answer Technical Interview Questions

Use this structure:

1. **Clarify requirements**: inputs, outputs, edge cases, browser support, and framework version.
2. **State constraints**: time and space complexity or performance requirements.
3. **Explain your approach**: brief algorithm or component architecture.
4. **Write code**: use clear names and handle invalid states.
5. **Test with examples**: include normal, edge, and performance cases.
6. **Discuss trade-offs**: alternative approaches and production concerns.

Example opening:

> "I would separate this into a controlled UI component and a small state hook. I will first validate inputs and loading/error states, then implement the feature, and finish by discussing accessibility and performance."

---

# 2. JavaScript Fundamentals

## 2.1 `var`, `let`, and `const`

- `var` is function-scoped and can be redeclared.
- `let` is block-scoped and can be reassigned.
- `const` is block-scoped and cannot be reassigned. An object or array assigned to `const` can still be mutated.
- Prefer `const`, then `let`. Avoid `var`.

```js
const person = { name: "Asha" };
person.name = "Ravi";
```

## 2.2 Closures

A closure is a function plus its lexical environment.

```js
function createCounter(initialValue = 0) {
  let value = initialValue;

  return {
    increment() {
      value += 1;
      return value;
    },
    getValue() {
      return value;
    },
  };
}

const counter = createCounter();
counter.increment(); // 1
```

**Best explanation**: closures allow data encapsulation and are useful for callbacks, memoization, factories, and event handlers.

## 2.3 `this`

`this` depends on how a function is called:

- Method call: `obj.method()` => object
- Plain call: `fn()` => global/undefined depending on strict mode
- Constructor: `new Fn()` => new instance
- `call`/`apply`/`bind`: explicitly supplied value
- Arrow functions: lexical `this`

```js
const user = {
  name: "Asha",
  greet() {
    return `Hello, ${this.name}`;
  },
};

const greet = user.greet.bind(user);
```

## 2.4 Event Loop

JavaScript executes synchronous code first, then microtasks, then tasks from the task queue.

```js
console.log("1");

Promise.resolve().then(() => console.log("2"));

setTimeout(() => console.log("3"), 0);

console.log("4");

// Output: 1, 4, 2, 3
```

Microtasks include promise callbacks and `queueMicrotask`. Timers and UI events are task callbacks.

## 2.5 Promises and Async/Await

```js
async function fetchUser(id) {
  const response = await fetch(`/api/users/${id}`);

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}
```

Always use `try/catch` for UI error handling and cancellation or stale-request protection.

## 2.6 Deep and Shallow Copy

```js
const original = { profile: { name: "Asha" } };

const shallow = { ...original };
shallow.profile.name = "Ravi"; // Mutates shared nested object

const deep = structuredClone(original); // Supported in modern browsers
```

For React state, prefer immutable updates:

```js
setUser((current) => ({
  ...current,
  profile: {
    ...current.profile,
    name: "Ravi",
  },
}));
```

## 2.7 Common Array Methods

```js
const users = [
  { name: "Asha", active: true },
  { name: "Ravi", active: false },
];

const activeNames = users
  .filter((user) => user.active)
  .map((user) => user.name);

const anyInactive = users.some((user) => !user.active);
const allActive = users.every((user) => user.active);
const firstActive = users.find((user) => user.active);
```

---

# 3. JavaScript Coding Interview Problems

## 3.1 Two Sum

**Problem**: Return indices of two numbers that equal a target.

```js
function twoSum(numbers, target) {
  const seen = new Map();

  for (let index = 0; index < numbers.length; index += 1) {
    const complement = target - numbers[index];

    if (seen.has(complement)) {
      return [seen.get(complement), index];
    }

    seen.set(numbers[index], index);
  }

  return [];
}

// Time: O(n), Space: O(n)
```

## 3.2 Flatten a Nested Array

```js
function flatten(value) {
  const result = [];

  function visit(item) {
    if (Array.isArray(item)) {
      for (const nestedItem of item) visit(nestedItem);
    } else {
      result.push(item);
    }
  }

  visit(value);
  return result;
}
```

## 3.3 Debounce

```js
function debounce(callback, delay) {
  let timerId;

  return function debounced(...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => callback.apply(this, args), delay);
  };
}
```

**Use for**: search inputs and resize handlers. **Not for**: writes that must happen quickly.

## 3.4 Throttle

```js
function throttle(callback, delay) {
  let lastCall = 0;

  return function throttled(...args) {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      callback.apply(this, args);
    }
  };
}
```

## 3.5 Deep Equal

```js
function isDeepEqual(left, right) {
  if (Object.is(left, right)) return true;
  if (
    typeof left !== "object" ||
    typeof right !== "object" ||
    left === null ||
    right === null
  ) {
    return false;
  }

  if (Array.isArray(left) !== Array.isArray(right)) return false;

  const leftKeys = Object.keys(left);
  const rightKeys = Object.keys(right);

  if (leftKeys.length !== rightKeys.length) return false;

  return leftKeys.every(
    (key) =>
      Object.prototype.hasOwnProperty.call(right, key) &&
      isDeepEqual(left[key], right[key])
  );
}
```

## 3.6 Group By

```js
function groupBy(items, keyGetter) {
  return items.reduce((groups, item) => {
    const key = keyGetter(item);
    (groups[key] ??= []).push(item);
    return groups;
  }, {});
}
```

## 3.7 Promise Pool

Run at most `limit` promises concurrently.

```js
async function promisePool(tasks, limit) {
  const results = new Array(tasks.length);
  let nextIndex = 0;

  async function runWorker() {
    while (nextIndex < tasks.length) {
      const index = nextIndex;
      nextIndex += 1;
      results[index] = await tasks[index]();
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(limit, tasks.length) }, runWorker)
  );

  return results;
}
```

## 3.8 Retry with Exponential Backoff

```js
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function retry(operation, attempts = 3, baseDelay = 250) {
  let lastError;

  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;
      if (attempt === attempts - 1) break;
      await sleep(baseDelay * 2 ** attempt);
    }
  }

  throw lastError;
}
```

---

# 4. React Fundamentals

## 4.1 Virtual DOM

React represents the UI as a component tree and creates an in-memory virtual representation. After state or props change, React compares the new result with the previous result and updates only affected DOM nodes.

It is not inherently faster than every hand-written DOM update. Its main benefit is a predictable, declarative programming model.

## 4.2 State vs Props

- **Props**: data passed from parent to child; read-only in the child.
- **State**: component-owned data that changes over time.
- Keep state close to the components that use it.
- Lift state up when multiple components need it.
- Use derived values instead of duplicating state.

```tsx
function Greeting({ name }: { name: string }) {
  return <h1>Hello, {name}</h1>;
}

function App() {
  const [name, setName] = useState("Asha");
  return (
    <>
      <input value={name} onChange={(event) => setName(event.target.value)} />
      <Greeting name={name} />
    </>
  );
}
```

## 4.3 Controlled vs Uncontrolled Components

Controlled input:

```tsx
const [value, setValue] = useState("");
<input value={value} onChange={(event) => setValue(event.target.value)} />;
```

Uncontrolled input:

```tsx
const inputRef = useRef<HTMLInputElement>(null);
```

Prefer controlled components for validation and synchronous UI state. Prefer uncontrolled components or `defaultValue` for simple forms or large integrations.

## 4.4 Rendering and Keys

Keys help React match items across renders. Use stable, unique IDs. Never use array indices for reorderable, insertable, or deletable lists.

```tsx
{todos.map((todo) => (
  <TodoItem key={todo.id} todo={todo} />
))}
```

## 4.5 Reconciliation

React preserves a component if it has the same type and position. Changing component type remounts it. Moving a component or changing keys can remount or reuse instances. Hooks remain tied to a component's position.

## 4.6 Effects

Use `useEffect` for synchronization with systems outside React: network requests, subscriptions, timers, browser APIs, and imperative libraries.

```tsx
useEffect(() => {
  const controller = new AbortController();

  fetch(url, { signal: controller.signal })
    .then((response) => response.json())
    .then(setData)
    .catch((error) => {
      if (error.name !== "AbortError") setError(error);
    });

  return () => controller.abort();
}, [url]);
```

Do not use effects for values derived during render.

```tsx
const filteredUsers = users.filter((user) => user.active);
```

## 4.7 Strict Mode

In development, React Strict Mode can run effect setup and cleanup extra times to detect missing cleanup. Effects should be idempotent and subscriptions/timers/requests should be cleaned up.

## 4.8 `useRef` vs `useState`

- `useState` creates a rendered, observable state value.
- `useRef` stores mutable instance data without triggering render.
- Use refs for DOM nodes and imperative handles.

```tsx
const inputRef = useRef<HTMLInputElement>(null);

function focusInput() {
  inputRef.current?.focus();
}
```

## 4.9 `useMemo` vs `useCallback`

```tsx
const expensiveValue = useMemo(() => calculate(items), [items]);
const handleClick = useCallback(() => remove(id), [id, remove]);
```

Do not use them by default. Optimize only after measuring or because a dependency requires referential stability.

## 4.10 React.memo

```tsx
const UserRow = memo(function UserRow({ user, onSelect }) {
  return <button onClick={() => onSelect(user.id)}>{user.name}</button>;
});
```

Memoization helps when an expensive child re-renders due to an unchanged input, but inline object/array props may defeat it.

## 4.11 Context

Use context for state that is broadly shared and infrequently changed. It is not a general replacement for prop passing or an external store.

```tsx
const ThemeContext = createContext<"light" | "dark" | null>(null);

function useTheme() {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error("useTheme must be used inside ThemeProvider");
  return theme;
}
```

## 4.12 Custom Hooks

Custom hooks extract reusable stateful behavior and must begin with `use`.

```tsx
function useDebouncedValue<T>(value: T, delay: number) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timerId = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timerId);
  }, [value, delay]);

  return debouncedValue;
}
```

## 4.13 Error Boundaries

An error boundary catches render, lifecycle, and child-effect errors in React class components. It does not catch event-handler, server, or asynchronous errors.

```tsx
class ErrorBoundary extends Component<
  PropsWithChildren,
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    reportError(error, info);
  }

  render() {
    return this.state.hasError
      ? <h1>Something went wrong.</h1>
      : this.props.children;
  }
}
```

## 4.14 Accessibility

A strong answer should include:

- Semantic HTML
- Keyboard support
- Visible focus
- Labels and descriptions
- `aria-*` only when semantic HTML is insufficient
- Live regions for dynamic status
- Focus management in dialogs
- Do not convey meaning by color alone

---

# 5. React Coding Interview Components

## 5.1 Counter

```tsx
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <output aria-live="polite">{count}</output>
      <button onClick={() => setCount((value) => value - 1)}>Decrease</button>
      <button onClick={() => setCount((value) => value + 1)}>Increase</button>
    </div>
  );
}
```

## 5.2 Todo App

```tsx
type Todo = { id: number; title: string; completed: boolean };

function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");

  function addTodo(event: FormEvent) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    setTodos((current) => [
      ...current,
      { id: Date.now(), title: trimmedTitle, completed: false },
    ]);
    setTitle("");
  }

  function toggleTodo(id: number) {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function removeTodo(id: number) {
    setTodos((current) => current.filter((todo) => todo.id !== id));
  }

  return (
    <main>
      <form onSubmit={addTodo}>
        <label htmlFor="todo-title">Todo</label>
        <input
          id="todo-title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <button>Add</button>
      </form>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span>{todo.title}</span>
            <button onClick={() => removeTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
```

## 5.3 Search with Debounce and Abort

```tsx
function UserSearch() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, 300);
  const [users, setUsers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setUsers([]);
      setError("");
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError("");

    fetch(`/api/users?q=${encodeURIComponent(debouncedQuery)}`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("Search failed");
        return response.json();
      })
      .then((data) => setUsers(data.users))
      .catch((requestError) => {
        if (requestError.name !== "AbortError") {
          setError(requestError.message);
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [debouncedQuery]);

  return (
    <div>
      <label htmlFor="search">Search users</label>
      <input
        id="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {loading && <p role="status">Loading...</p>}
      {error && <p role="alert">{error}</p>}
      <ul>{users.map((user) => <li key={user}>{user}</li>)}</ul>
    </div>
  );
}
```

## 5.4 Modal with Focus Management

```tsx
function Modal({ open, onClose, title, children }: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <h2>{title}</h2>
      {children}
      <button onClick={onClose}>Close</button>
    </dialog>
  );
}
```

Native `<dialog>` provides focus trapping and Escape behavior in modern browsers.

## 5.5 Infinite Scroll

```tsx
function InfiniteList() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState<number[]>([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`/api/items?page=${page}`, { signal: controller.signal })
      .then((response) => response.json())
      .then((data) => setItems((current) => [...current, ...data.items]));

    return () => controller.abort();
  }, [page]);

  useEffect(() => {
    const element = loaderRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setPage((current) => current + 1);
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
      <div ref={loaderRef} aria-hidden="true" />
    </>
  );
}
```

Production code should stop requesting when there is no next page and handle loading/errors.

## 5.6 Tabs

```tsx
type Tab = { id: string; label: string };

function Tabs({ tabs }: { tabs: Tab[] }) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id);

  return (
    <div>
      <div role="tablist" aria-label="Example tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map((tab) => (
        <section
          key={tab.id}
          role="tabpanel"
          id={`panel-${tab.id}`}
          hidden={activeTab !== tab.id}
        >
          Content for {tab.label}
        </section>
      ))}
    </div>
  );
}
```

Full keyboard implementation should support Arrow Left/Right, Home, and End.

## 5.7 `useLocalStorage`

```tsx
function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const storedValue = localStorage.getItem(key);
      return storedValue ? JSON.parse(storedValue) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage can be unavailable or quota can be exceeded.
    }
  }, [key, value]);

  return [value, setValue] as const;
}
```

## 5.8 Stop Propagation Example

```tsx
function Card() {
  function openCard() {
    console.log("card opened");
  }

  function deleteCard(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    console.log("deleted");
  }

  return (
    <article onClick={openCard}>
      <button onClick={deleteCard}>Delete</button>
    </article>
  );
}
```

## 5.9 Compound Accordion

```tsx
function Accordion({ items }: {
  items: Array<{ id: string; title: string; content: ReactNode }>;
}) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div>
      {items.map((item) => {
        const expanded = openId === item.id;

        return (
          <section key={item.id}>
            <h3>
              <button
                aria-expanded={expanded}
                aria-controls={`${item.id}-content`}
                onClick={() => setOpenId(expanded ? null : item.id)}
              >
                {item.title}
              </button>
            </h3>
            <div
              id={`${item.id}-content`}
              hidden={!expanded}
            >
              {item.content}
            </div>
          </section>
        );
      })}
    </div>
  );
}
```

---

# 6. React Patterns and Architecture

## 6.1 State Colocation

Keep state near consumers. Avoid moving state globally until it is needed by unrelated or distant parts of the tree.

## 6.2 Container and Presentational Components

A container coordinates data and state. A presentational component renders UI and emits typed callbacks.

```tsx
function UserListContainer() {
  const { users, loading } = useUsers();
  return <UserList users={users} loading={loading} />;
}

function UserList({ users, loading }: {
  users: Array<{ id: number; name: string }>;
  loading: boolean;
}) {
  if (loading) return <p>Loading...</p>;
  return <ul>{users.map((user) => <li key={user.id}>{user.name}</li>)}</ul>;
}
```

## 6.3 State Reducer Pattern

```tsx
type State = { count: number };
type Action =
  | { type: "increment"; amount: number }
  | { type: "reset" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "increment":
      return { count: state.count + action.amount };
    case "reset":
      return { count: 0 };
  }
}

const [state, dispatch] = useReducer(reducer, { count: 0 });
dispatch({ type: "increment", amount: 5 });
```

Use `useReducer` when state transitions are complex or should be testable independently.

## 6.4 Render Props

```tsx
function Toggle({ children }: {
  children: (value: boolean, toggle: () => void) => ReactNode;
}) {
  const [value, setValue] = useState(false);
  return children(value, () => setValue((current) => !current));
}
```

Custom hooks are usually preferred today.

## 6.5 Compound Components

Use context to share state among a small family of components.

```tsx
const AccordionContext = createContext<{
  openId: string | null;
  setOpenId: (id: string | null) => void;
} | null>(null);
```

## 6.6 Lifting State

When two siblings need the same state, place it in their closest common parent and pass values/callbacks down.

---

# 7. Redux and State Management

## 7.1 Redux Question

A strong answer:

- Redux provides a predictable single data store.
- Actions describe intent.
- Reducers perform pure state transitions.
- Selectors derive state.
- Middleware handles side effects and async work.
- Use Redux for complex shared state, not every `useState` case.

Redux Toolkit example:

```tsx
const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment(state) {
      state.value += 1;
    },
  },
});

export const { increment } = counterSlice.actions;
export default counterSlice.reducer;
```

## 7.2 Zustand Example

```tsx
type Store = {
  count: number;
  increment: () => void;
};

const useStore = create<Store>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}));

function Counter() {
  const count = useStore((state) => state.count);
  const increment = useStore((state) => state.increment);
  return <button onClick={increment}>{count}</button>;
}
```

Choose Zustand or Redux based on team complexity and ecosystem needs.

---

# 8. Next.js Fundamentals

## 8.1 Server Components vs Client Components

**Server Components**:

- Render on the server
- Can access server-only resources
- Reduce client JavaScript
- Cannot use state, effects, or browser APIs
- Can import client components

**Client Components**:

- Use `"use client"`
- Can use state, effects, browser APIs, and event handlers
- Should contain the smallest necessary interactive boundary

```tsx
// app/dashboard/page.tsx
import { DashboardFilters } from "./DashboardFilters";

export default async function DashboardPage() {
  const data = await getDashboardData();

  return (
    <>
      <h1>Dashboard</h1>
      <DashboardFilters />
      <p>{data.total}</p>
    </>
  );
}
```

```tsx
"use client";

import { useState } from "react";

export function DashboardFilters() {
  const [filter, setFilter] = useState("week");
  return (
    <select value={filter} onChange={(event) => setFilter(event.target.value)}>
      <option value="week">Week</option>
      <option value="month">Month</option>
    </select>
  );
}
```

## 8.2 App Router vs Pages Router

App Router uses `app/` with layouts, nested routes, Server Components, and route handlers.

Pages Router uses `pages/` and historically used `getServerSideProps`, `getStaticProps`, and `getStaticPaths`.

For a modern answer, present App Router unless the interviewer specifies Pages Router.

## 8.3 Dynamic Routes

```tsx
// app/products/[id]/page.tsx
export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <h1>Product {id}</h1>;
}
```

For older Next.js versions, `params` may be synchronous. Always match the installed Next.js version.

## 8.4 Route Handlers

```tsx
// app/api/users/route.ts
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? "";

  return NextResponse.json({
    users: [{ id: 1, name: "Asha" }].filter((user) =>
      user.name.toLowerCase().includes(query.toLowerCase())
    ),
  });
}
```

## 8.5 Server Actions

```tsx
"use server";

import { revalidatePath } from "next/cache";

export async function addTodo(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  if (!title) throw new Error("Title is required");

  await saveTodoToDatabase(title);
  revalidatePath("/todos");
}
```

```tsx
import { addTodo } from "./actions";

export default function TodoForm() {
  return (
    <form action={addTodo}>
      <label htmlFor="title">Title</label>
      <input id="title" name="title" required />
      <button type="submit">Add</button>
    </form>
  );
}
```

## 8.6 Streaming and Suspense

```tsx
import { Suspense } from "react";

export default function Page() {
  return (
    <main>
      <h1>Orders</h1>
      <Suspense fallback={<p>Loading orders...</p>}>
        <Orders />
      </Suspense>
    </main>
  );
}
```

Streaming lets users receive part of the page before slow data finishes.

## 8.7 Metadata

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse our products",
};
```

Dynamic metadata can use `generateMetadata` with route parameters.

## 8.8 Next.js Rendering Modes

- **Static rendering**: generated ahead of request time.
- **Dynamic rendering**: generated at request time.
- **Incremental Static Regeneration**: static content is revalidated periodically.
- **Streaming**: content arrives progressively.
- **Client rendering**: component logic and data fetching run in the browser.

Cache behavior is Next.js-version-specific. In interviews, explain intent and verify framework version details.

## 8.9 Middleware

```tsx
// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const isLoggedIn = request.cookies.has("session");

  if (!isLoggedIn && request.nextUrl.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
```

Middleware is not a complete authorization boundary. Perform authorization on server actions and server-side data access.

## 8.10 Images

```tsx
import Image from "next/image";

<Image
  src="/product.jpg"
  alt="Wireless headphones"
  width={800}
  height={600}
  sizes="(max-width: 768px) 100vw, 800px"
/>;
```

Use fixed/accurate dimensions and appropriate `sizes` to reduce layout shift and unnecessary downloads.

## 8.11 Font Optimization

Use `next/font` to self-host or optimize fonts and reduce layout shifts.

```tsx
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
```

## 8.12 Authentication in Next.js

Best answer:

- Store sessions in secure, HTTP-only cookies.
- Do not trust middleware or client state for authorization.
- Use server-side checks for protected pages, route handlers, and server actions.
- Use CSRF protection where applicable.
- Rotate secrets and invalidate sessions appropriately.

---

# 9. TypeScript for React

## 9.1 Props

```tsx
type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: "primary" | "danger";
};

function Button({ tone = "primary", ...props }: ButtonProps) {
  return <button data-tone={tone} {...props} />;
}
```

## 9.2 Generic Components

```tsx
type ListProps<T> = {
  items: T[];
  getKey: (item: T) => string;
  renderItem: (item: T) => ReactNode;
};

function List<T>({ items, getKey, renderItem }: ListProps<T>) {
  return <ul>{items.map((item) => <li key={getKey(item)}>{renderItem(item)}</li>)}</ul>;
}
```

## 9.3 Event Types

```tsx
function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
}

function handleChange(event: ChangeEvent<HTMLInputElement>) {}
function handleClick(event: MouseEvent<HTMLButtonElement>) {}
```

## 9.4 `unknown` vs `any`

Prefer `unknown` when a value can be untrusted. Validate before use.

```tsx
function isUser(value: unknown): value is { id: number; name: string } {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return typeof record.id === "number" && typeof record.name === "string";
}
```

Avoid `as any`.

## 9.5 `Record`, `Partial`, and `Pick`

```ts
type User = { id: number; name: string; role: "admin" | "user" };

type UserUpdates = Partial<User>;
type PublicUser = Pick<User, "id" | "name">;
type UserById = Record<number, User>;
```

---

# 10. Performance and Rendering

## 10.1 Core Web Vitals

- **LCP**: largest visible content should load quickly.
- **INP**: interactions should remain responsive.
- **CLS**: layout should not shift unexpectedly.

## 10.2 React Performance Checklist

- Avoid unnecessary global state.
- Memoize only expensive work or referentially sensitive props.
- Split components and data boundaries.
- Use stable keys.
- Paginate or virtualize large lists.
- Use `startTransition` for lower-priority UI updates.
- Preserve event and effect cleanup.
- Use profiling tools before optimizing.

```tsx
import { startTransition, useState } from "react";

const [query, setQuery] = useState("");

function handleChange(value: string) {
  setQuery(value);
  startTransition(() => setSearchResults(filterLargeList(value)));
}
```

## 10.3 Code Splitting

```tsx
const Chart = lazy(() => import("./Chart"));

<Suspense fallback={<p>Loading chart...</p>}>
  <Chart />
</Suspense>;
```

Next.js dynamic imports can also reduce initial JavaScript.

## 10.4 Virtualization

For thousands of rows, render only visible items. Libraries such as TanStack Virtual or react-window are common. A simple interview answer should explain:

- fixed or measured item sizes
- scroll offsets
- overscan
- stable keys
- accessibility

## 10.5 Bundle and Network

- Remove unused dependencies.
- Use tree shaking.
- Compress and cache assets.
- Use responsive and lazy-loaded images.
- Prefetch only likely navigation.
- Use HTTP cache and CDNs carefully.

---

# 11. Testing

## 11.1 Testing Strategy

- Unit test pure functions and hooks.
- Component test user-visible behavior.
- Integration test multi-component flows.
- End-to-end test critical journeys.
- Use mocking only at external boundaries.

## 11.2 React Testing Library

```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TodoApp } from "./TodoApp";

test("adds a todo", async () => {
  const user = userEvent.setup();
  render(<TodoApp />);

  await user.type(screen.getByLabelText("Todo"), "Review PR");
  await user.click(screen.getByRole("button", { name: "Add" }));

  expect(screen.getByText("Review PR")).toBeInDocument();
});
```

Test accessibility and behavior rather than implementation details.

## 11.3 Jest Mock Example

```tsx
global.fetch = jest.fn().mockResolvedValue({
  ok: true,
  json: async () => ({ users: ["Asha"] }),
} as Response);
```

Prefer MSW for realistic API integration tests.

---

# 12. Security

## 12.1 XSS

React escapes strings rendered by JSX. Never render raw HTML unless content is sanitized and necessary.

```tsx
// Avoid when input is untrusted:
<div dangerouslySetInnerHTML={{ __html: untrustedContent }} />
```

## 12.2 CSRF

Use framework-supported CSRF defenses, same-site cookies, origin validation, and server-side authorization.

## 12.3 Secrets

In Next.js:

- `NEXT_PUBLIC_*` variables are exposed to the browser.
- Keep API keys and private credentials in server-only modules.
- Never put secrets in client components or source files.

---

# 13. Common Interview Questions with Best Answers

## What happens when React state changes?

The state update is scheduled. React renders the component and affected children, creates a new UI representation, reconciles changes, and commits required DOM updates. Effects run after commit according to dependencies.

## Why shouldn't state be updated during render?

Updating state during render can cause repeated renders or infinite loops. Derive values during render or place updates in events/effects.

## Why can stale closures occur?

A callback captures values from the render when it was created. In event handlers and effects, use current dependencies and functional state updates where appropriate.

```tsx
setCount((current) => current + 1);
```

## How do you prevent stale API responses?

Abort in-flight requests, invalidate responses with request IDs, and ignore responses from superseded queries.

## How do you decide between context and Redux?

Use context for simple, infrequently changing shared values. Use Redux or another store for complex state transitions, large teams, middleware, subscriptions, devtools, or normalized data.

## What is hydration?

Hydration attaches React event handlers and state to server-rendered HTML. For App Router, Server Components add server output and client components hydrate where needed. Mismatches may occur if HTML differs between server and client.

## How does Next.js improve SEO?

It supports server rendering or static generation, metadata, clean URLs, fast initial rendering, image/font optimization, sitemap generation, structured data, and canonical URLs.

## What is the difference between SSR and CSR?

SSR renders HTML on the server for a request or build. CSR renders after JavaScript executes in the browser. Next.js can combine server-rendered HTML with client-side hydration and streaming.

## How would you design a large dashboard?

- Keep server data fetching in Server Components.
- Split interactive islands into Client Components.
- Normalize and cache shared API data.
- Lazy-load charts and secondary panels.
- Virtualize large tables.
- Define loading, empty, error, and stale states.
- Use URL search parameters for shareable filters.
- Add route-level and component-level boundaries.

---

# 14. Frontend System Design Template

Use this for components, dashboards, autocomplete, e-commerce, chat, or notifications.

## Requirements

- User journeys
- Device and browser support
- Data volume
- Real-time needs
- Accessibility
- Offline behavior
- Security
- SEO

## API and Data Model

Define entities and request/response shapes.

```ts
type Product = {
  id: string;
  name: string;
  price: number;
  inStock: boolean;
};
```

## Architecture

- Routing and layouts
- Server vs client components
- State ownership
- Cache and invalidation
- Error boundaries
- Loading states

## Performance

- Pagination or virtualization
- Request batching/debouncing
- Memoization only after profiling
- Asset optimization
- Code splitting

## Reliability

- Retry and timeout policy
- Fallback UI
- Stale data policy
- Request cancellation
- Observability

## Accessibility

- Keyboard navigation
- Focus management
- Announcements
- Semantic HTML
- Color contrast

---

# 15. Machine Coding Challenge Example: Tabs

Requirements:

- Active tab state
- Keyboard navigation
- Controlled or uncontrolled API
- No duplicate panels
- Empty tabs state
- Preserve accessibility

Implementation:

```tsx
type TabItem = {
  id: string;
  label: string;
  panel: ReactNode;
};

function Tabs({ items }: { items: TabItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | undefined;

    if (event.key === "ArrowRight") nextIndex = (index + 1) % items.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + items.length) % items.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = items.length - 1;

    if (nextIndex !== undefined) {
      event.preventDefault();
      const nextId = items[nextIndex].id;
      setActiveId(nextId);
      document.getElementById(`tab-${nextId}`)?.focus();
    }
  }

  if (items.length === 0) return null;

  return (
    <div>
      <div role="tablist" aria-label="Tabs">
        {items.map((item, index) => (
          <button
            id={`tab-${item.id}`}
            key={item.id}
            role="tab"
            aria-selected={activeId === item.id}
            aria-controls={`panel-${item.id}`}
            tabIndex={activeId === item.id ? 0 : -1}
            onKeyDown={(event) => handleKeyDown(event, index)}
            onClick={() => setActiveId(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {items.map((item) => (
        <div
          id={`panel-${item.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${item.id}`}
          key={item.id}
          hidden={activeId !== item.id}
        >
          {item.panel}
        </div>
      ))}
    </div>
  );
}
```

---

# 16. Machine Coding Challenge Example: Paginated Table

```tsx
type SortDirection = "asc" | "desc";

function PaginatedTable<T extends { id: string }>({
  rows,
  columns,
  pageSize = 10,
}: {
  rows: T[];
  columns: Array<{ key: keyof T; label: string }>;
  pageSize?: number;
}) {
  const [page, setPage] = useState(1);
  const [sortKey, setSortKey] = useState<keyof T | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const sortedRows = useMemo(() => {
    if (!sortKey) return rows;

    return [...rows].sort((left, right) => {
      const leftValue = String(left[sortKey]);
      const rightValue = String(right[sortKey]);
      const comparison = leftValue.localeCompare(rightValue);
      return sortDirection === "asc" ? comparison : -comparison;
    });
  }, [rows, sortKey, sortDirection]);

  const pageCount = Math.max(1, Math.ceil(sortedRows.length / pageSize));
  const visibleRows = sortedRows.slice((page - 1) * pageSize, page * pageSize);

  function changeSort(key: keyof T) {
    if (sortKey === key) {
      setSortDirection((current) => current === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  }

  return (
    <>
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={String(column.key)}>
                <button onClick={() => changeSort(column.key)}>
                  {column.label}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visibleRows.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td key={String(column.key)}>{String(row[column.key])}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <button disabled={page === 1} onClick={() => setPage((value) => value - 1)}>
        Previous
      </button>
      <span>Page {page} of {pageCount}</span>
      <button
        disabled={page === pageCount}
        onClick={() => setPage((value) => value + 1)}
      >
        Next
      </button>
    </>
  );
}
```

For server-side sorting and pagination, sort and fetch from the server, and keep `page`, `sort`, and `direction` in the URL.

---

# 17. Quick Revision Checklist

## JavaScript

- Closures
- `this`
- Event loop
- Prototypes
- Promises
- Map/Set
- Array methods
- Equal comparisons
- Debounce/throttle
- Currying
- Polyfills

## React

- Components and props
- State and controlled inputs
- Hooks and rules of hooks
- Effect lifecycle
- Context
- Reconciliation and keys
- Performance
- Suspense
- Error boundaries
- Accessibility
- Testing

## Next.js

- App Router
- Server and Client Components
- Layouts and nested routes
- Route handlers
- Server actions
- Metadata
- Rendering and caching
- Streaming
- Middleware
- Images and fonts
- Authentication and authorization

## Interview Delivery

- Ask constraints
- Mention edge cases
- Start with a simple solution
- Optimize only with evidence
- Explain complexity
- Add tests
- Discuss trade-offs
- Use accessible semantic markup

