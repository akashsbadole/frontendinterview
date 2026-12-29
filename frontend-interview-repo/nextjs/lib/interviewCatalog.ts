export type InterviewProblem = {
  id: string;
  category: "JavaScript" | "React" | "Next.js" | "HTML/CSS";
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  explanation: string;
  talkingPoints: string[];
  code: string;
  reactFile?: string;
};

export const interviewProblems: InterviewProblem[] = [
  {
    id: "debounce",
    category: "JavaScript",
    title: "Debounce",
    difficulty: "Medium",
    explanation:
      "Debounce delays a callback until calls have stopped for the configured wait time. It is ideal for search inputs and resize handlers.",
    talkingPoints: ["Time complexity: O(1) per call", "Clear the previous timer", "Preserve callback context and arguments"],
    code: `function debounce(callback, delay) {\n  let timerId;\n  return function debounced(...args) {\n    clearTimeout(timerId);\n    timerId = setTimeout(() => callback.apply(this, args), delay);\n  };\n}`,
  },
  {
    id: "throttle",
    category: "JavaScript",
    title: "Throttle",
    difficulty: "Medium",
    explanation:
      "Throttle limits a callback to at most once in every time window. It is useful for scroll, mousemove, and drag interactions.",
    talkingPoints: ["Choose leading/trailing behavior", "Use timestamps or timers", "Do not overuse for ordinary state updates"],
    code: `function throttle(callback, delay) {\n  let lastCall = 0;\n  return function throttled(...args) {\n    const now = Date.now();\n    if (now - lastCall >= delay) {\n      lastCall = now;\n      callback.apply(this, args);\n    }\n  };\n}`,
  },
  {
    id: "deep-clone",
    category: "JavaScript",
    title: "Deep Clone",
    difficulty: "Medium",
    explanation:
      "A deep clone creates separate copies of nested values. structuredClone is preferred for modern browser data, while JSON methods lose types and functions.",
    talkingPoints: ["Understand copy limitations", "Prefer immutable updates in React", "Handle circular values if required"],
    code: `function deepClone(value) {\n  return structuredClone(value);\n}\n\nconst copy = deepClone({ profile: { name: "Asha" } });`,
  },
  {
    id: "two-sum",
    category: "JavaScript",
    title: "Two Sum",
    difficulty: "Easy",
    explanation:
      "Store numbers already seen and look for the complement of each number. This avoids a nested loop.",
    talkingPoints: ["Time complexity: O(n)", "Space complexity: O(n)", "Return indices or [] when absent"],
    code: `function twoSum(numbers, target) {\n  const seen = new Map();\n  for (let index = 0; index < numbers.length; index++) {\n    const complement = target - numbers[index];\n    if (seen.has(complement)) return [seen.get(complement), index];\n    seen.set(numbers[index], index);\n  }\n  return [];\n}`,
  },
  {
    id: "flatten",
    category: "JavaScript",
    title: "Flatten Nested Array",
    difficulty: "Medium",
    explanation:
      "Recursively visit every nested array and append non-array values to the result.",
    talkingPoints: ["Support arbitrary nesting", "Iterative and recursive solutions", "Time complexity: O(n)"],
    code: `function flatten(value) {\n  const result = [];\n  function visit(item) {\n    if (Array.isArray(item)) item.forEach(visit);\n    else result.push(item);\n  }\n  visit(value);\n  return result;\n}`,
  },
  {
    id: "promise-pool",
    category: "JavaScript",
    title: "Promise Pool",
    difficulty: "Hard",
    explanation:
      "A promise pool starts only a bounded number of async tasks at a time. It is useful for API and file workloads.",
    talkingPoints: ["Preserve result order", "Handle task failures", "No more than limit concurrent workers"],
    code: `async function promisePool(tasks, limit) {\n  const results = new Array(tasks.length);\n  let nextIndex = 0;\n  async function worker() {\n    while (nextIndex < tasks.length) {\n      const index = nextIndex++;\n      results[index] = await tasks[index]();\n    }\n  }\n  await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, worker));\n  return results;\n}`,
  },
  {
    id: "retry",
    category: "JavaScript",
    title: "Retry with Backoff",
    difficulty: "Medium",
    explanation:
      "Retry transient failures with increasing delays and a maximum attempt count.",
    talkingPoints: ["Only retry safe/transient failures", "Use exponential backoff", "Preserve the final error"],
    code: `const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));\nasync function retry(operation, attempts = 3) {\n  for (let attempt = 0; attempt < attempts; attempt++) {\n    try { return await operation(); }\n    catch (error) {\n      if (attempt === attempts - 1) throw error;\n      await sleep(250 * 2 ** attempt);\n    }\n  }\n}`,
  },
  {
    id: "deep-equal",
    category: "JavaScript",
    title: "Deep Equal",
    difficulty: "Hard",
    explanation:
      "Compare nested objects by keys and values rather than object identity.",
    talkingPoints: ["Use Object.is for primitives", "Compare arrays and plain objects", "Handle null and missing keys"],
    code: `function deepEqual(left, right) {\n  if (Object.is(left, right)) return true;\n  if (!left || !right || typeof left !== "object" || typeof right !== "object") return false;\n  const leftKeys = Object.keys(left);\n  const rightKeys = Object.keys(right);\n  return leftKeys.length === rightKeys.length &&\n    leftKeys.every((key) => Object.hasOwn(right, key) && deepEqual(left[key], right[key]));\n}`,
  },
  {
    id: "group-by",
    category: "JavaScript",
    title: "Group By",
    difficulty: "Easy",
    explanation:
      "Reduce a collection into buckets using a key derived from each item.",
    talkingPoints: ["Time complexity: O(n)", "Avoid prototype pollution", "Object or Map can store groups"],
    code: `function groupBy(items, keyGetter) {\n  return items.reduce((groups, item) => {\n    const key = keyGetter(item);\n    (groups[key] ??= []).push(item);\n    return groups;\n  }, {});\n}`,
  },
  {
    id: "curry",
    category: "JavaScript",
    title: "Curry",
    difficulty: "Hard",
    explanation:
      "Currying converts a multi-argument function into nested functions that collect arguments.",
    talkingPoints: ["Support partial application", "Preserve this context if needed", "Return a value once enough arguments exist"],
    code: `function curry(fn) {\n  return function curried(...args) {\n    if (args.length >= fn.length) return fn(...args);\n    return (...nextArgs) => curried(...args, ...nextArgs);\n  };\n}`,
  },
  {
    id: "counter",
    category: "React",
    title: "Counter",
    difficulty: "Easy",
    explanation:
      "Use state for a rendered value and functional updates when the next state depends on the previous state.",
    talkingPoints: ["Never mutate state directly", "Use functional updates", "Expose accessible status"],
    code: `const [count, setCount] = useState(0);\n\n<button onClick={() => setCount((value) => value - 1)}>-</button>\n<output aria-live="polite">{count}</output>\n<button onClick={() => setCount((value) => value + 1)}>+</button>`,
    reactFile: "src/problems/01-counter/Counter.tsx",
  },
  {
    id: "todo",
    category: "React",
    title: "Todo Application",
    difficulty: "Medium",
    explanation:
      "Model todos as immutable objects and derive UI behavior from their completed state.",
    talkingPoints: ["Stable unique keys", "Trim input", "Prevent duplicate submissions"],
    code: `setTodos((current) => [...current, { id: crypto.randomUUID(), title, completed: false }]);\nsetTodos((current) => current.map((todo) =>\n  todo.id === id ? { ...todo, completed: !todo.completed } : todo\n));`,
    reactFile: "src/problems/02-todo-app/TodoApp.tsx",
  },
  {
    id: "accordion",
    category: "React",
    title: "Accordion",
    difficulty: "Easy",
    explanation:
      "Use a single open ID for exclusive accordion behavior or a set for multiple open panels.",
    talkingPoints: ["aria-expanded", "aria-controls", "hidden or conditional content"],
    code: `const [openId, setOpenId] = useState(null);\n<button\n  aria-expanded={openId === id}\n  aria-controls={\`\${id}-content\`}\n  onClick={() => setOpenId(openId === id ? null : id)}\n/>`,
    reactFile: "src/problems/03-accordion/Accordion.tsx",
  },
  {
    id: "tabs",
    category: "React",
    title: "Accessible Tabs",
    difficulty: "Medium",
    explanation:
      "Accessible tabs require roles, relationships, roving tabindex, and Arrow/Home/End keyboard support.",
    talkingPoints: ["tablist/tab/tabpanel roles", "One tab in the tab sequence", "Activate on click and keyboard"],
    code: `<div role="tablist">\n  <button role="tab" aria-selected={active} tabIndex={active ? 0 : -1}>Tab</button>\n</div>\n<div role="tabpanel" aria-labelledby="tab-id">Content</div>`,
    reactFile: "src/problems/04-tabs/Tabs.tsx",
  },
  {
    id: "modal",
    category: "React",
    title: "Modal Dialog",
    difficulty: "Medium",
    explanation:
      "Use the native dialog element for focus trapping and Escape behavior, then manage open state in React.",
    talkingPoints: ["Restore focus", "Prevent background interaction", "Handle Escape and close callbacks"],
    code: `<dialog ref={dialogRef} onCancel={(event) => {\n  event.preventDefault(); onClose();\n}}>\n  <h2>Confirmation</h2>\n  <button onClick={onClose}>Close</button>\n</dialog>`,
    reactFile: "src/problems/05-modal/Modal.tsx",
  },
  {
    id: "search",
    category: "React",
    title: "Debounced Search",
    difficulty: "Medium",
    explanation:
      "Debounce text input and cancel stale requests so the UI reflects the newest query.",
    talkingPoints: ["useEffect cleanup", "AbortController", "Loading and error states"],
    code: `useEffect(() => {\n  const controller = new AbortController();\n  fetch(\`/api?q=\${encodeURIComponent(query)}\`, { signal: controller.signal });\n  return () => controller.abort();\n}, [query]);`,
    reactFile: "src/problems/06-debounced-search/DebouncedSearch.tsx",
  },
  {
    id: "infinite-scroll",
    category: "React",
    title: "Infinite Scroll",
    difficulty: "Hard",
    explanation:
      "Observe a sentinel element and append data once it enters the viewport. Production code also handles pagination and failures.",
    talkingPoints: ["IntersectionObserver cleanup", "Stop at the final page", "Prevent duplicate requests"],
    code: `useEffect(() => {\n  const observer = new IntersectionObserver(([entry]) => {\n    if (entry.isIntersecting) setPage((page) => page + 1);\n  });\n  observer.observe(loaderRef.current);\n  return () => observer.disconnect();\n}, []);`,
    reactFile: "src/problems/07-infinite-list/InfiniteList.tsx",
  },
  {
    id: "table",
    category: "React",
    title: "Sort and Paginate Table",
    difficulty: "Hard",
    explanation:
      "Derive sorted and paginated rows. For large datasets, sorting and pagination should happen on the server.",
    talkingPoints: ["Reset page on filters", "Stable sort semantics", "Server-side pagination for scale"],
    code: `const visibleRows = rows\n  .sort(compareRows)\n  .slice((page - 1) * pageSize, page * pageSize);`,
    reactFile: "src/problems/08-paginated-table/PaginatedTable.tsx",
  },
  {
    id: "progress",
    category: "React",
    title: "Progress Bar",
    difficulty: "Easy",
    explanation:
      "Use aria-valuemin, aria-valuemax, and aria-valuenow for an accessible custom progress indicator.",
    talkingPoints: ["Clamp values", "Avoid negative widths", "Use output or live region if status changes"],
    code: `<div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}>\n  <div style={{ width: \`\${value}%\` }} />\n</div>`,
    reactFile: "src/problems/09-progress-bar/ProgressBar.tsx",
  },
  {
    id: "rating",
    category: "React",
    title: "Star Rating",
    difficulty: "Medium",
    explanation:
      "Separate hover preview from committed rating. Use buttons or a radiogroup for accessible selection.",
    talkingPoints: ["Mouse and keyboard support", "Clear hover preview", "Single selected value"],
    code: `const shownRating = hoveredRating || rating;\n{[1,2,3,4,5].map((star) => (\n  <button onMouseEnter={() => setHovered(star)} onClick={() => setRating(star)}>★</button>\n))}`,
    reactFile: "src/problems/10-star-rating/StarRating.tsx",
  },
  {
    id: "traffic-light",
    category: "React",
    title: "Traffic Light",
    difficulty: "Medium",
    explanation:
      "Use an effect for the active timer and clean it up whenever the light changes.",
    talkingPoints: ["Effect cleanup", "Closed-over state", "Timer replacement"],
    code: `useEffect(() => {\n  const timerId = setTimeout(nextLight, durations[active]);\n  return () => clearTimeout(timerId);\n}, [active]);`,
    reactFile: "src/problems/11-traffic-light/TrafficLight.tsx",
  },
  {
    id: "stopwatch",
    category: "React",
    title: "Stopwatch",
    difficulty: "Medium",
    explanation:
      "Track elapsed time with performance.now so interval drift does not accumulate.",
    talkingPoints: ["Refs for timing anchors", "Interval cleanup", "Pause and resume accurately"],
    code: `const elapsed = elapsedAtStart + performance.now() - startedAt;\nsetElapsedMs(elapsed);\nconst intervalId = setInterval(update, 100);`,
    reactFile: "src/problems/12-stopwatch/Stopwatch.tsx",
  },
  {
    id: "forms",
    category: "React",
    title: "Form Validation",
    difficulty: "Medium",
    explanation:
      "Keep field values and derived errors explicit. Prefer event handlers or onSubmit validation unless validation must be reactive.",
    talkingPoints: ["Trim and normalize values", "Associate errors with fields", "NoValidate only for custom behavior"],
    code: `const errors = validate(values);\nsetErrors(errors);\nif (Object.keys(errors).length === 0) submit(values);`,
    reactFile: "src/problems/13-form-validation/FormValidation.tsx",
  },
  {
    id: "cart",
    category: "React",
    title: "Shopping Cart",
    difficulty: "Medium",
    explanation:
      "Store quantities by product ID and derive the total instead of storing a redundant computed total.",
    talkingPoints: ["Immutable updates", "Remove zero quantities", "Derived values with useMemo"],
    code: `setCart((current) => ({ ...current, [id]: (current[id] ?? 0) + amount }));\nconst total = products.reduce((sum, product) => sum + product.price * (cart[product.id] ?? 0), 0);`,
    reactFile: "src/problems/14-shopping-cart/ShoppingCart.tsx",
  },
  {
    id: "typeahead",
    category: "React",
    title: "Autocomplete / Typeahead",
    difficulty: "Hard",
    explanation:
      "A combobox needs input state, listbox suggestions, active descendant, keyboard navigation, and selection behavior.",
    talkingPoints: ["Arrow keys and Escape", "ARIA combobox relationships", "Cancel stale async suggestions"],
    code: `<input role="combobox" aria-expanded={open} aria-controls="options" aria-activedescendant={activeId} />\n<ul id="options" role="listbox">...</ul>`,
    reactFile: "src/problems/15-typeahead/Typeahead.tsx",
  },
  {
    id: "theme",
    category: "React",
    title: "Theme Context",
    difficulty: "Medium",
    explanation:
      "Context shares broad, stable values. Split providers and consumers, and fail fast when a hook is used outside the provider.",
    talkingPoints: ["Avoid passing every prop", "Memoize provider values", "Use an external store for frequently changing data"],
    code: `const ThemeContext = createContext(null);\nfunction useTheme() {\n  const value = useContext(ThemeContext);\n  if (!value) throw new Error("ThemeProvider is required");\n  return value;\n}`,
    reactFile: "src/problems/16-theme-context/ThemeContext.tsx",
  },
  {
    id: "server-component",
    category: "Next.js",
    title: "Server Component",
    difficulty: "Medium",
    explanation:
      "Server Components render on the server and can access server-only resources without adding their code or dependencies to the client bundle.",
    talkingPoints: ["No browser APIs or hooks", "Smallest possible Client Component boundary", "Keep secrets server-side"],
    code: `export default async function Page() {\n  const data = await getDashboardData();\n  return <Dashboard data={data} />;\n}`,
  },
  {
    id: "client-component",
    category: "Next.js",
    title: "Client Component",
    difficulty: "Medium",
    explanation:
      "A Client Component uses useState, effects, event handlers, or browser APIs. Add 'use client' at the module boundary.",
    talkingPoints: ["Keep interactive islands small", "Props must be serializable", "Hydration must match server HTML"],
    code: `"use client";\n\nexport function Filters() {\n  const [filter, setFilter] = useState("week");\n  return <select value={filter} onChange={(event) => setFilter(event.target.value)} />;\n}`,
  },
  {
    id: "dynamic-route",
    category: "Next.js",
    title: "Dynamic Route",
    difficulty: "Medium",
    explanation:
      "The app router dynamic segment becomes a Promise-like params value in modern Next.js. Await params before using the route ID.",
    talkingPoints: ["File convention [id]", "Validate unknown IDs", "Return notFound() for missing data"],
    code: `export default async function Page({ params }: { params: Promise<{ id: string }> }) {\n  const { id } = await params;\n  return <h1>Product {id}</h1>;\n}`,
  },
  {
    id: "route-handler",
    category: "Next.js",
    title: "Route Handler",
    difficulty: "Medium",
    explanation:
      "Route Handlers implement HTTP endpoints in app/api routes and can return JSON, redirects, streams, or Response objects.",
    talkingPoints: ["Use NextRequest and NextResponse", "Validate query and body", "Set cache headers intentionally"],
    code: `export async function GET(request: NextRequest) {\n  const query = request.nextUrl.searchParams.get("q") ?? "";\n  return NextResponse.json({ users: searchUsers(query) });\n}`,
  },
  {
    id: "server-action",
    category: "Next.js",
    title: "Server Action",
    difficulty: "Hard",
    explanation:
      "Server Actions execute server-side mutation code and can be invoked by form actions. Revalidate affected routes after successful writes.",
    talkingPoints: ["Validate authentication and input", "Use revalidatePath/revalidateTag", "Do not trust middleware alone"],
    code: `"use server";\n\nexport async function addTodo(formData: FormData) {\n  const title = String(formData.get("title") ?? "").trim();\n  await saveTodo(title);\n  revalidatePath("/todos");\n}`,
  },
  {
    id: "streaming",
    category: "Next.js",
    title: "Streaming with Suspense",
    difficulty: "Medium",
    explanation:
      "Streaming sends available page output before slower async work finishes.",
    talkingPoints: ["Wrap independent slow boundaries", "Provide useful fallbacks", "Avoid layout shift"],
    code: `<Suspense fallback={<p>Loading revenue...</p>}>\n  <Revenue />\n</Suspense>`,
  },
  {
    id: "metadata",
    category: "Next.js",
    title: "Metadata",
    difficulty: "Easy",
    explanation:
      "Static metadata lives in export metadata; dynamic route metadata uses generateMetadata.",
    talkingPoints: ["Title and description", "Open Graph and canonical URLs", "Generate dynamic metadata from params"],
    code: `export const metadata: Metadata = {\n  title: "Products",\n  description: "Browse products",\n};`,
  },
  {
    id: "proxy",
    category: "Next.js",
    title: "Proxy / Middleware",
    difficulty: "Hard",
    explanation:
      "Proxy code runs before routes to redirect or rewrite requests. It is not a complete authorization boundary.",
    talkingPoints: ["Protect routing UX", "Verify authorization in server code", "Use matchers"],
    code: `export function proxy(request: NextRequest) {\n  if (!request.cookies.has("session")) {\n    return NextResponse.redirect(new URL("/login", request.url));\n  }\n  return NextResponse.next();\n}`,
  },
  {
    id: "caching",
    category: "Next.js",
    title: "Caching and Revalidation",
    difficulty: "Hard",
    explanation:
      "Choose static, dynamic, or revalidated behavior based on data freshness and request variability.",
    talkingPoints: ["Request memoization", "Data cache", "Full-route cache and revalidation"],
    code: `await fetch(url, { next: { revalidate: 60 } });\nrevalidateTag("products");\nrevalidatePath("/products");`,
  },
  {
    id: "hydration",
    category: "Next.js",
    title: "Hydration",
    difficulty: "Medium",
    explanation:
      "Hydration attaches React event handling to server-rendered HTML. Browser-only values can cause mismatches.",
    talkingPoints: ["Avoid server/client randomness", "Use suppressHydrationWarning sparingly", "Mount browser-only UI in effects"],
    code: `const [mounted, setMounted] = useState(false);\nuseEffect(() => setMounted(true), []);\nif (!mounted) return null;`,
  },
  {
    id: "html-semantics",
    category: "HTML/CSS",
    title: "Semantic HTML",
    difficulty: "Easy",
    explanation:
      "Use native elements and landmarks before recreating behavior with div elements.",
    talkingPoints: ["main/nav/header/footer", "button for actions", "a for navigation"],
    code: `<main>\n  <h1>Dashboard</h1>\n  <nav aria-label="Primary">...</nav>\n  <button type="button">Save</button>\n</main>`,
  },
  {
    id: "css-layout",
    category: "HTML/CSS",
    title: "Flex and Grid Layout",
    difficulty: "Medium",
    explanation:
      "Flexbox is ideal for one-dimensional alignment. Grid is ideal for two-dimensional page or card layout.",
    talkingPoints: ["Use grid for regions", "Use flex for rows", "Add responsive breakpoints"],
    code: `.layout {\n  display: grid;\n  grid-template-columns: 280px minmax(0, 1fr);\n}\n.toolbar {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}`,
  },
  {
    id: "responsive",
    category: "HTML/CSS",
    title: "Responsive Design",
    difficulty: "Easy",
    explanation:
      "Build fluid layouts with relative units, clamp(), auto-fit grids, and purposeful breakpoints.",
    talkingPoints: ["Mobile-first", "No horizontal overflow", "Use responsive images"],
    code: `.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 1rem;\n}`,
  },
  {
    id: "box-model",
    category: "HTML/CSS",
    title: "Box Model and Specificity",
    difficulty: "Easy",
    explanation:
      "The box model includes content, padding, border, and margin. Border-box sizing simplifies width calculations.",
    talkingPoints: ["Specificity and source order", "Avoid !important", "Use logical properties"],
    code: `* { box-sizing: border-box; }\n.card {\n  inline-size: 100%;\n  padding: 1rem;\n  border: 1px solid #ccc;\n}`,
  },
];
