export type ProblemDetail = {
  explanation: string;
  points: string[];
  code: string;
};

export const problemDetails: Record<string, ProblemDetail> = {
  counter: {
    explanation: "Use React state for the rendered count. Functional updates are safest because they use the latest state and support batched renders.",
    points: ["Keep state close to the component", "Use functional updates", "Expose the count to assistive technology"],
    code: `const [count, setCount] = useState(0);\n\n<button onClick={() => setCount((value) => value - 1)}>-</button>\n<output aria-live="polite">{count}</output>\n<button onClick={() => setCount((value) => value + 1)}>+</button>`,
  },
  "todo-app": {
    explanation: "Model each todo as an immutable object. Derive completion styles and add, toggle, and delete operations with immutable array updates.",
    points: ["Stable unique keys", "Trim submitted titles", "Map and filter rather than mutate"],
    code: `setTodos((current) => [...current, { id: crypto.randomUUID(), title, completed: false }]);\nsetTodos((current) => current.map((todo) =>\n  todo.id === id ? { ...todo, completed: !todo.completed } : todo\n));`,
  },
  accordion: {
    explanation: "Track the ID of the open panel. Use aria-expanded and aria-controls so assistive technology understands the relationship.",
    points: ["Single or multiple open panels", "Semantic heading and button", "Use hidden for collapsed content"],
    code: `const [openId, setOpenId] = useState(null);\n\n<button\n  aria-expanded={openId === id}\n  aria-controls={\`\${id}-content\`}\n  onClick={() => setOpenId(openId === id ? null : id)}\n/>`,
  },
  tabs: {
    explanation: "Implement accessible tabs with ARIA roles, roving tabindex, and Arrow Left, Arrow Right, Home, and End keyboard navigation.",
    points: ["tablist, tab, and tabpanel roles", "One tab in the tab sequence", "aria-selected and aria-controls"],
    code: `function handleKeyDown(event, index) {\n  if (event.key === "ArrowRight") setActive(tabs[(index + 1) % tabs.length]);\n  if (event.key === "ArrowLeft") setActive(tabs[(index - 1 + tabs.length) % tabs.length]);\n}`,
  },
  modal: {
    explanation: "Use the native dialog element for focus containment and Escape behavior, while React owns open state and close callbacks.",
    points: ["Restore focus after close", "Prevent dialog cancellation default", "Use a close button and explicit callback"],
    code: `<dialog ref={dialogRef} onCancel={(event) => {\n  event.preventDefault();\n  onClose();\n}}>\n  <button onClick={onClose}>Close</button>\n</dialog>`,
  },
  "debounced-search": {
    explanation: "Wait until typing pauses before running a search. Cancel stale requests and always render loading and error states.",
    points: ["Custom debounce hook", "AbortController for fetch cleanup", "Ignore empty queries"],
    code: `useEffect(() => {\n  const timerId = setTimeout(() => setDebouncedValue(value), delay);\n  return () => clearTimeout(timerId);\n}, [value, delay]);`,
  },
  "infinite-list": {
    explanation: "Observe a sentinel element and append the next page when it becomes visible. Guard against repeated loads and stop at the final page.",
    points: ["IntersectionObserver cleanup", "Loading and end boundaries", "Prevent duplicate page requests"],
    code: `useEffect(() => {\n  const observer = new IntersectionObserver(([entry]) => {\n    if (entry.isIntersecting) setPage((page) => page + 1);\n  });\n  observer.observe(loaderRef.current);\n  return () => observer.disconnect();\n}, []);`,
  },
  "paginated-table": {
    explanation: "Sort a copy of the source rows and derive the visible page. Large datasets should sort and paginate on the server.",
    points: ["Reset page when filters change", "Stable sort copy", "Disable boundary buttons"],
    code: `const sorted = [...rows].sort(compareRows);\nconst visible = sorted.slice((page - 1) * pageSize, page * pageSize);`,
  },
  "progress-bar": {
    explanation: "Clamp progress between zero and one hundred and expose its value with ARIA progressbar attributes.",
    points: ["aria-valuemin and aria-valuemax", "aria-valuenow", "Never render negative width"],
    code: `<div role="progressbar"\n  aria-valuemin={0}\n  aria-valuemax={100}\n  aria-valuenow={value}>\n  <div style={{ width: \`\${value}%\` }} />\n</div>`,
  },
  "star-rating": {
    explanation: "Keep hover preview separate from committed rating. A rating control should support click and keyboard selection.",
    points: ["Radiogroup or radio semantics", "Clear hover preview on leave", "One committed rating"],
    code: `const shownRating = hoveredRating || rating;\n{[1,2,3,4,5].map((star) => (\n  <button onMouseEnter={() => setHovered(star)} onClick={() => setRating(star)}>★</button>\n))}`,
  },
  "traffic-light": {
    explanation: "Use an effect to schedule the current light duration and clean up the timer before the next light.",
    points: ["Effect cleanup prevents old timers", "Map each state to duration", "Preserve active state"],
    code: `useEffect(() => {\n  const timerId = setTimeout(nextLight, durations[active]);\n  return () => clearTimeout(timerId);\n}, [active]);`,
  },
  stopwatch: {
    explanation: "Track elapsed duration with performance.now instead of incrementing by the interval size, preventing interval drift.",
    points: ["Start/pause/resume correctly", "Use refs for timing anchors", "Clear intervals on cleanup"],
    code: `const elapsed = elapsedAtStart + performance.now() - startedAt;\nsetElapsedMs(elapsed);\nconst intervalId = setInterval(update, 100);`,
  },
  "form-validation": {
    explanation: "Keep values and errors in React state. Validate on submit or reactively, associate errors with fields, and prevent invalid submission.",
    points: ["Controlled fields", "aria-invalid and descriptions", "No silent validation failures"],
    code: `function validate(values) {\n  const errors = {};\n  if (!values.email.includes("@")) errors.email = "Valid email required";\n  return errors;\n}\n\nonSubmit={(event) => { event.preventDefault(); setErrors(validate(values)); }}`,
  },
  "shopping-cart": {
    explanation: "Store quantities by product ID and derive the total. Use immutable state updates and remove items when quantity reaches zero.",
    points: ["Normalized cart state", "Derived totals", "Handle negative quantity"],
    code: `setCart((current) => ({ ...current, [id]: (current[id] ?? 0) + amount }));\nconst total = products.reduce((sum, product) =>\n  sum + product.price * (cart[product.id] ?? 0), 0);`,
  },
  typeahead: {
    explanation: "Implement a combobox with input state, listbox options, active descendant, keyboard selection, and stale-result protection.",
    points: ["Arrow, Enter, and Escape behavior", "aria-activedescendant", "Abort async searches"],
    code: `<input role="combobox" aria-expanded={open}\n  aria-controls="options" aria-activedescendant={activeId} />\n<ul id="options" role="listbox">...</ul>`,
  },
  "theme-context": {
    explanation: "Share theme state with context and validate that consumers are inside the provider. Memoize provider values only if needed.",
    points: ["Avoid prop drilling", "Fail fast outside provider", "Context is not a global store for every state"],
    code: `const ThemeContext = createContext(null);\nfunction useTheme() {\n  const value = useContext(ThemeContext);\n  if (!value) throw new Error("ThemeProvider is required");\n  return value;\n}`,
  },
  "password-strength": {
    explanation: "Derive strength from several password rules and present a clear, accessible result without claiming password security.",
    points: ["Length, case, number, and symbol rules", "Memoize derived score", "Never send plain password logs"],
    code: `const strength = useMemo(() => {\n  let score = 0;\n  if (password.length >= 8) score++;\n  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;\n  if (/\\d/.test(password)) score++;\n  return score;\n}, [password]);`,
  },
  "file-upload": {
    explanation: "Read selected File objects in the change handler, validate type and size, and do not assume file names are unique.",
    points: ["accept is guidance, validate again", "Show names and sizes", "Store a preview URL only after validation"],
    code: `function selectFiles(event) {\n  const selected = Array.from(event.target.files ?? []);\n  setFiles(selected.filter((file) => file.type.startsWith("image/")));\n}`,
  },
  stepper: {
    explanation: "Track a validated step index and render a current-step indicator. Block navigation until required step data is valid.",
    points: ["Previous and next boundaries", "aria-current on active step", "Validate before advancement"],
    code: `const [step, setStep] = useState(0);\n<button disabled={step === 0} onClick={() => setStep((value) => value - 1)}>Previous</button>\n<button disabled={step === steps.length - 1} onClick={() => setStep((value) => value + 1)}>Next</button>`,
  },
  "fetch-abort": {
    explanation: "Synchronize external requests with state and abort stale requests during new inputs or unmount.",
    points: ["AbortController cleanup", "Ignore AbortError", "Loading and error boundaries"],
    code: `useEffect(() => {\n  const controller = new AbortController();\n  fetch(url, { signal: controller.signal });\n  return () => controller.abort();\n}, [url]);`,
  },
  "effects-lifecycle": {
    explanation: "Effects synchronize React components with external systems. Separate mount setup, dependency updates, and cleanup, and keep event-only work out of effects.",
    points: ["Declare every real dependency", "Clean timers and subscriptions", "Do not model render derivations as effects"],
    code: `useEffect(() => {\n  const controller = new AbortController();\n  loadData(controller.signal);\n  return () => controller.abort();\n}, [requestKey]);`,
  },
  "custom-hooks": {
    explanation: "Custom hooks extract reusable stateful behavior while preserving hooks rules and return explicit, typed APIs.",
    points: ["Names start with use", "Do not call hooks conditionally", "Keep abstractions smaller than components"],
    code: `function useOnlineStatus() {\n  const [online, setOnline] = useState(navigator.onLine);\n  useEffect(() => {\n    const update = () => setOnline(navigator.onLine);\n    window.addEventListener("online", update);\n    window.addEventListener("offline", update);\n    return () => {\n      window.removeEventListener("online", update);\n      window.removeEventListener("offline", update);\n    };\n  }, []);\n  return online;\n}`,
  },
  memoization: {
    explanation: "Use memoization only for measured expensive work or referentially stable dependencies. It does not replace correct state ownership.",
    points: ["Profile before optimizing", "Memoize calculations and callbacks deliberately", "Avoid unstable object props"],
    code: `const visibleItems = useMemo(() => items.filter(predicate), [items, predicate]);\nconst handleDelete = useCallback((id) => remove(id), [remove]);`,
  },
  "state-reducer": {
    explanation: "A reducer centralizes complex transitions behind named actions and keeps state updates predictable and testable.",
    points: ["Actions describe intent", "Reducers must be pure", "Use one state shape for one workflow"],
    code: `function reducer(state, action) {\n  switch (action.type) {\n    case "increment": return { count: state.count + action.amount };\n    case "reset": return { count: 0 };\n    default: return state;\n  }\n}`,
  },
  "error-boundaries": {
    explanation: "Error boundaries isolate render and lifecycle failures. Event, server, and async failures require separate handling.",
    points: ["Place boundaries around meaningful regions", "Log componentDidCatch reports", "Provide retry or navigation"],
    code: `class ErrorBoundary extends Component {\n  state = { hasError: false };\n  static getDerivedStateFromError() { return { hasError: true }; }\n  componentDidCatch(error, info) { reportError(error, info); }\n  render() { return this.state.hasError ? <p>Unable to render.</p> : this.props.children; }\n}`,
  },
  portals: {
    explanation: "Portals render DOM outside the visual React component hierarchy while preserving React event and state behavior.",
    points: ["Use for dialogs and floating menus", "Handle focus and body scroll", "Respect stacking contexts"],
    code: `createPortal(<Modal />, document.getElementById("modal-root"));`,
  },
  suspense: {
    explanation: "Suspense represents an asynchronous boundary. It is not only a loading spinner and should be placed around independent work.",
    points: ["Use meaningful fallbacks", "Avoid surrounding unrelated content", "Stream independent boundaries"],
    code: `<Suspense fallback={<ProductSkeleton />}>\n  <AsyncProductList />\n</Suspense>`,
  },
  "testing-strategy": {
    explanation: "Test behavior through accessible queries, external boundaries, and critical user flows rather than component implementation.",
    points: ["Unit test pure logic", "Integration test user behavior", "Mock network at the boundary"],
    code: `await user.click(screen.getByRole("button", { name: "Save" }));\nexpect(await screen.findByRole("status")).toHaveTextContent("Saved");`,
  },
  "state-management": {
    explanation: "Choose local state, context, a server cache, or an external store based on update frequency, ownership, and team needs.",
    points: ["Do not make every value global", "Normalize complex shared data", "Separate server and client state"],
    code: `const todos = useStore((state) => state.todos);\nconst addTodo = useStore((state) => state.addTodo);`,
  },
  reconciliation: {
    explanation: "React matches elements by type and position and uses keys to preserve item identity across list updates.",
    points: ["Stable keys identify list items", "Changing type remounts a subtree", "Hooks follow component position"],
    code: `<ul>{items.map((item) => <TodoItem key={item.id} todo={item} />)}</ul>`,
  },
  closures: {
    explanation: "A closure retains access to its lexical environment even after the outer function has returned.",
    points: ["Useful for factories and callbacks", "Capture loop variables carefully", "Watch stale effect closures"],
    code: `function makeCounter() {\n  let count = 0;\n  return () => ++count;\n}`,
  },
  "event-loop": {
    explanation: "The browser runs synchronous work, drains microtasks, and then processes task queue callbacks. Long tasks block rendering.",
    points: ["Promises run as microtasks", "Timers are task callbacks", "Yield work to avoid blocking interaction"],
    code: `console.log("sync");\nPromise.resolve().then(() => console.log("microtask"));\nsetTimeout(() => console.log("task"), 0);`,
  },
  promises: {
    explanation: "Promises represent pending, fulfilled, or rejected async work. Await should be paired with try/catch and cancellation when relevant.",
    points: ["Promise.all fails fast", "Promise.allSettled waits for every result", "Avoid unhandled rejections"],
    code: `try {\n  const [user, orders] = await Promise.all([fetchUser(), fetchOrders()]);\n} catch (error) {\n  showError(error);\n}`,
  },
  "javascript-this": {
    explanation: "this is determined by call form, binding, constructor, or arrow lexical capture.",
    points: ["Prefer explicit arguments in functions", "bind or arrow wrappers preserve object context", "Avoid depending on plain-call this"],
    code: `const handle = object.method.bind(object);\nconst arrow = () => object.value;`,
  },
  prototypes: {
    explanation: "JavaScript objects inherit through prototype chains. Classes are syntax over constructor functions and prototype-based behavior.",
    points: ["Prefer composition unless inheritance is clear", "Object.create defines prototype links", "Avoid modifying built-in prototypes"],
    code: `const child = Object.create(parent);\nchild.action = function () { return this.value; };`,
  },
  modules: {
    explanation: "ES modules provide static imports, live bindings, and one module instance. Bundlers can tree-shake unused exports.",
    points: ["Use named exports for utilities", "Avoid circular dependencies", "Do not confuse default with live binding"],
    code: `export function sum(values) { return values.reduce((total, value) => total + value, 0); }\nimport { sum } from "./math";`,
  },
  "var-let-const": {
    explanation: "const is for values that should not be reassigned, let is block-scoped and reassignable, and var is function-scoped with legacy hoisting behavior.",
    points: ["Prefer const, then let", "Avoid var in modern code", "const does not make objects immutable"],
    code: `const name = "Asha";\nlet count = 0;\ncount += 1;\nconst user = { name };`,
  },
  equality: {
    explanation: "Use === for strict comparison by type and value. Object and array comparison remains reference-based.",
    points: ["Object.is handles NaN and -0 specifically", "== performs coercion and can be surprising", "Objects are compared by identity"],
    code: `1 === "1"; // false\nNaN === NaN; // false\nObject.is(NaN, NaN); // true\n[] === []; // false`,
  },
  coercion: {
    explanation: "JavaScript converts values between types in operations and loose comparisons. Explicit conversion makes intent clearer.",
    points: ["Use explicit Number(), String(), or Boolean()", "Arrays and objects use ToPrimitive", "Avoid ambiguous loose equality"],
    code: `String(42); // "42"\nNumber("42"); // 42\nBoolean(""); // false`,
  },
  "array-methods": {
    explanation: "map, filter, reduce, find, some, and every express common array transformations and queries.",
    points: ["map and filter create arrays", "reduce is the most general transform", "some/every short-circuit"],
    code: `const names = users.filter((user) => user.active).map((user) => user.name);\nconst hasAdmin = users.some((user) => user.role === "admin");`,
  },
  hoisting: {
    explanation: "Declarations are initialized in a scope before execution. function declarations are callable, let/const are in a temporal dead zone, and var reads as undefined.",
    points: ["Do not rely on accidental hoisting", "Declare values before use", "TDZ errors are preferable to stale undefined values"],
    code: `console.log(value); // undefined\nvar value = 10;\n// console.log(name); // ReferenceError\nconst name = "Asha";`,
  },
  scope: {
    explanation: "Scope determines lexical name lookup. JavaScript has function, block, module, and global lexical environments.",
    points: ["Inner scopes capture outer bindings", "let and const are block-scoped", "var ignores block scope"],
    code: `let name = "global";\n{\n  let name = "block";\n  console.log(name);\n}`,
  },
  "call-apply-bind": {
    explanation: "call and apply invoke immediately with an explicit this value; apply accepts arguments as an array, while bind returns a bound function.",
    points: ["call and apply differ by argument shape", "bind preserves this for later calls", "Explicit parameters are often simpler"],
    code: `fn.call(object, 1, 2);\nfn.apply(object, [1, 2]);\nconst bound = fn.bind(object);`,
  },
  "map-set": {
    explanation: "Map stores key-value pairs with identity-based keys. Set stores unique values and can preserve insertion order.",
    points: ["Map supports arbitrary keys", "Set.has is O(1) average", "Map iteration follows insertion order"],
    code: `const byId = new Map();\nbyId.set(1, "Asha");\nconst unique = [...new Set([1, 1, 2])];`,
  },
  "weak-collections": {
    explanation: "WeakMap and WeakSet hold weak references to key objects and do not prevent garbage collection.",
    points: ["WeakMap keys must be objects", "No iteration or size API", "Useful for metadata caches"],
    code: `const metadata = new WeakMap();\nmetadata.set(element, { selected: true });`,
  },
  "iterators-generators": {
    explanation: "Iterators expose next() and generators use yield to produce sequences lazily.",
    points: ["Iterable objects implement Symbol.iterator", "Generators preserve paused state", "for...of consumes iterables"],
    code: `function* range(start, end) {\n  for (let value = start; value <= end; value++) yield value;\n}\n[...range(1, 3)];`,
  },
  "destructuring-spread": {
    explanation: "Destructuring extracts values, while spread copies or expands iterable and object values.",
    points: ["Use defaults for missing values", "Rest collects remaining values", "Spread objects creates shallow copies"],
    code: `const { name, role = "user" } = user;\nconst copy = { ...user, name: "Ravi" };`,
  },
  "optional-chaining": {
    explanation: "Optional chaining safely stops property or call access when a value is null or undefined.",
    points: ["Use only for genuinely optional paths", "It does not turn a missing object into a fallback", "Combine with ?? for defaults"],
    code: `const city = user?.address?.city ?? "Unknown";`,
  },
  "execution-context": {
    explanation: "An execution context includes lexical scope, variable bindings, this, and the current code position.",
    points: ["Call stacks contain execution contexts", "Closures retain lexical environments", "Async callbacks create later contexts"],
    code: `function outer() {\n  const value = 1;\n  return function inner() { return value; };\n}`,
  },
  "microtasks-tasks": {
    explanation: "Tasks represent browser work such as timers and events; microtasks drain after a task and before the next task/render opportunity.",
    points: ["Promise callbacks are microtasks", "queueMicrotask schedules microtasks", "Do not starve tasks with infinite microtasks"],
    code: `queueMicrotask(() => console.log("microtask"));\nsetTimeout(() => console.log("task"), 0);`,
  },
  "abort-controller": {
    explanation: "AbortController cancels browser operations that accept a signal, including fetch requests.",
    points: ["One controller can abort related work", "Catch AbortError separately", "Cleanup controllers on unmount"],
    code: `const controller = new AbortController();\nfetch("/api/users", { signal: controller.signal });\ncontroller.abort();`,
  },
  "memory-gc": {
    explanation: "The JavaScript runtime automatically reclaims unreachable objects, but reachable listeners, caches, and closures can retain memory.",
    points: ["Clean event listeners and timers", "Weak collections avoid strong key retention", "Large arrays and DOM references need lifecycle discipline"],
    code: `useEffect(() => {\n  addEventListener("resize", update);\n  return () => removeEventListener("resize", update);\n}, []);`,
  },
};
