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
    code: `function handleKeyDown(event, index) {\n  if (event.key === "ArrowRight\") setActive(tabs[(index + 1) % tabs.length]);\n  if (event.key === "ArrowLeft\") setActive(tabs[(index - 1 + tabs.length) % tabs.length]);\n}`,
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
};
