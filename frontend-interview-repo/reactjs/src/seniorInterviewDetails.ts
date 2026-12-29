export type SeniorInterviewDetail = {
  complexity: string;
  seniorAnswer: string;
  edgeCases: string[];
  pitfalls: string[];
  followUps: string[];
};

export const seniorInterviewDetails: Record<string, SeniorInterviewDetail> = {
  counter: {
    complexity: "O(1) state update; re-render cost depends on the component tree.",
    seniorAnswer: "Start with the smallest controlled state, use a functional update for the next count, and keep derived output in render. Then discuss batching, stale closures, minimum/maximum bounds, and testability.",
    edgeCases: ["Multiple rapid clicks", "Minimum and maximum bounds", "Reset while a queued update exists"],
    pitfalls: ["Using count + 1 instead of a functional update", "Replacing state with an object unnecessarily", "Rendering timers or side effects as state"],
    followUps: ["How does React batch these updates?", "How would you expose imperative increment/reset behavior?", "How would you test rapid clicks?"],
  },
  "todo-app": {
    complexity: "Add O(n) due to array creation, toggle O(n), delete O(n), render O(n).",
    seniorAnswer: "Model todos as immutable records, keep draft text separately, and make mutations atomic. A senior solution prevents whitespace-only submissions, uses stable IDs, handles duplicate names, and defines persistence/error behavior.",
    edgeCases: ["Whitespace-only titles", "Rapid duplicate submits", "Editing and deleting a pending item", "Storage/API failure"],
    pitfalls: ["Using array index as key", "Mutating todo objects", "Relying on Date.now() for uniqueness", "Duplicating visible state"],
    followUps: ["How would you persist and rehydrate todos?", "How would you support optimistic updates?", "How would you virtualize 100,000 todos?"],
  },
  accordion: {
    complexity: "O(n) render; O(1) open-panel lookup only if the open ID is state.",
    seniorAnswer: "Separate disclosure state from content state and use semantic heading-plus-button markup. Decide whether multiple panels may be open, then implement keyboard behavior and preserve panel state only if it has not been unmounted.",
    edgeCases: ["No open panel", "All panels removable", "Controlled state", "Nested interactive content"],
    pitfalls: ["Arbitrary div click regions", "Missing button type", "Using aria-expanded alone", "Unmounting expensive content unintentionally"],
    followUps: ["Exclusive or multi-open API?", "How would you animate while respecting reduced motion?", "How would you expose a controlled mode?"],
  },
  tabs: {
    complexity: "O(n) to render and inspect tabs; O(1) active-tab transitions.",
    seniorAnswer: "Build a controlled and uncontrolled API if appropriate, use roving tabindex, and preserve URL or state selection. Activation must update the visual tab and associated panel atomically.",
    edgeCases: ["Home/End navigation", "Empty tab list", "Dynamic tab removal", "Automatic versus manual activation"],
    pitfalls: ["All tabs in the tab sequence", "Missing aria-controls", "Panel hidden with CSS instead of removing from accessibility tree", "Focus lost after removal"],
    followUps: ["How would keyboard behavior differ for vertical tabs?", "How would lazy panels handle loading?", "How would URL state remain shareable?"],
  },
  modal: {
    complexity: "O(n) mount cost for dialog content; focus restoration is O(1) with a stored element.",
    seniorAnswer: "Prefer a native dialog or an established accessible primitive. The parent owns open state, the dialog owns focus trapping and Escape semantics, and close actions restore the trigger focus.",
    edgeCases: ["Nested dialogs", "Browser without showModal", "Async close", "Route/navigation while open"],
    pitfalls: ["No focus restoration", "Handling Escape twice", "Scroll not locked", "Rendering modal content in a container with transform/overflow"],
    followUps: ["How do you prevent stale onClose callbacks?", "How would you implement nested confirmation?", "How would you test focus behavior?"],
  },
  "debounced-search": {
    complexity: "O(1) timer work per update plus O(n) rendering/filtering for local results.",
    seniorAnswer: "Separate raw input, debounce wait, and authoritative query state. Every request must use a request key or AbortController so an older response cannot win.",
    edgeCases: ["Empty query", "Rapid route changes", "Request failure", "Component unmount", "Same text after edit"],
    pitfalls: ["Debouncing only network but not UI", "Missing cleanup", "No stale-response protection", "No minimum characters"],
    followUps: ["Would debounce or AbortController handle stale responses?", "How would you cache repeated queries?", "How would you test timing deterministically?"],
  },
  "infinite-list": {
    complexity: "Initial O(k), append O(k), and memory grows with rendered items.",
    seniorAnswer: "Define page boundaries, sentinel position, loading lock, terminal state, and error retry. For large datasets, virtualization is more appropriate than infinite DOM growth.",
    edgeCases: ["Sentinel remains in view", "No next page", "Concurrent loads", "Scroll-to-item", "API failure"],
    pitfalls: ["Loading state updated in the observer callback", "Observer recreated incorrectly", "Page increment without page lock", "No retry or terminal state"],
    followUps: ["What happens if API data is inserted while scrolling?", "How would you resume after an error?", "How would virtualization affect scroll position?"],
  },
  "paginated-table": {
    complexity: "Client sort O(n log n), page slice O(k); server pagination ideally O(k) plus database indexing.",
    seniorAnswer: "Define sorting and pagination contracts before coding. Keep filters, sort, and page in URL/query state for large applications, and never mutate the original collection.",
    edgeCases: ["Empty data", "Changing sort or filter", "Page beyond new page count", "Mixed data types", "Stable equal values"],
    pitfalls: ["Mutating the source array", "Resetting page incorrectly", "Comparing numbers as strings", "Client pagination for server data"],
    followUps: ["How would you implement server sorting and pagination?", "How would totals and totals pages stay consistent?", "How would you announce sort changes?"],
  },
  "progress-bar": {
    complexity: "O(1) state update and render.",
    seniorAnswer: "Clamp the value to the documented range, expose ARIA progress semantics, and separate determinate progress from indeterminate loading.",
    edgeCases: ["Initial 0", "Completing 100", "NaN or out-of-range values", "Screen-reader announcements"],
    pitfalls: ["Using width without semantic roles", "Announcing every percentage", "Allowing negative width", "No reduced-motion handling"],
    followUps: ["When should aria-live be used?", "How would known and unknown progress differ?", "How would you animate without layout cost?"],
  },
  "star-rating": {
    complexity: "O(n) for five fixed options; O(1) selection update.",
    seniorAnswer: "Separate preview and committed state. Use native radio semantics or a radiogroup with keyboard behavior, and make the written label and selected state unambiguous.",
    edgeCases: ["Half stars", "Zero selection", "Mouse leave", "Keyboard selection", "Read-only mode"],
    pitfalls: ["Representing stars as labels without radio semantics", "Preview overriding committed state", "Missing form value", "Only mouse support"],
    followUps: ["How would half-star precision work?", "How would you submit it as a form?", "How would color-only ratings fail?"],
  },
  "traffic-light": {
    complexity: "O(1) timer and state transition.",
    seniorAnswer: "Model the sequence as data and have the effect own the timer for the active state. Cleanup must happen before changing state; avoid effect state updates that are not synchronized.",
    edgeCases: ["Pause/resume", "Tab background throttling", "Unmount", "Strict Mode effect replay"],
    pitfalls: ["setInterval with fixed phase assumptions", "Missing cleanup", "Deriving sequence with mutable index", "Transitioning immediately after mount"],
    followUps: ["How would traffic lights stay correct after browser suspension?", "How would you pause and resume?", "How would you test timers?"],
  },
  stopwatch: {
    complexity: "O(1) update; interval callback keeps UI at a controlled update frequency.",
    seniorAnswer: "Use performance.now plus accumulated elapsed time. State is the display snapshot, refs store timing anchors, and cleanup prevents intervals from surviving unmount.",
    edgeCases: ["Pause and resume", "System sleep", "Large elapsed durations", "Reset during interval"],
    pitfalls: ["Adding interval 100 ms every tick", "Storing Date.now() without drift handling", "Race on toggle", "Starting two intervals"],
    followUps: ["Why use performance.now?", "How would laps be stored?", "How would you avoid excessive renders?"],
  },
  "form-validation": {
    complexity: "O(f) for f fields on submit; rendering O(f).",
    seniorAnswer: "Create a single normalization and validation contract shared by submit and field changes. Never replace server validation with client validation, and keep field, error, touched, and submission states distinct.",
    edgeCases: ["Trimmed values", "Cross-field rules", "Async validation", "Race on submit", "Server 422 responses"],
    pitfalls: ["Only validating at submit", "Stale async validation", "Clearing all errors on every input", "No error-summary for screen readers"],
    followUps: ["When should validation run?", "How would schema validation use Zod?", "How would you handle a server-side field error?"],
  },
  "shopping-cart": {
    complexity: "Quantity update O(1), total calculation O(p) for p products.",
    seniorAnswer: "Store canonical product IDs and quantities, derive totals and item counts, and keep server price/stock authoritative. A UI-only cart is not enough for checkout.",
    edgeCases: ["Quantity one to zero", "Out-of-stock item", "Concurrent tabs", "Currency precision", "Currency and discount changes"],
    pitfalls: ["Floating-point currency arithmetic", "Storing both quantity and total", "No stock upper bound", "Price data from mutable UI state"],
    followUps: ["How would quantity changes call an API?", "How would optimistic updates be rolled back?", "How would cart state persist?"],
  },
  typeahead: {
    complexity: "Local filtering O(n); async search cost depends on backend and debounce.",
    seniorAnswer: "Treat the input, selected value, open state, active option, loading state, and request state separately. Keyboard selection must not trigger a form submit unexpectedly.",
    edgeCases: ["No results", "Arrow at boundaries", "Escape", "Click versus blur", "Stale async results", "Selecting by Enter"],
    pitfalls: ["Combining role=combobox with wrong ARIA", "Filtering null suggestions", "Active descendant without scroll", "Missing request cancellation"],
    followUps: ["How would you highlight matches safely?", "How would you handle 100,000 local options?", "How would server pagination work?"],
  },
  "theme-context": {
    complexity: "O(subtree) consumer updates when context value changes.",
    seniorAnswer: "Context is appropriate for low-frequency global UI configuration. Separate theme state, system preference, persisted preference, and provider value; memoize the provider value only if profiling proves benefit.",
    edgeCases: ["System preference changes", "Initial flash", "Hydration mismatch", "Storage unavailable", "Nested providers"],
    pitfalls: ["Wrapping all app state in context", "Unstable provider object", "Reading window during initial server render", "Using CSS and state inconsistently"],
    followUps: ["Why might context trigger broad rerenders?", "How would you use external store or CSS variables?", "How would SSR set the initial theme?"],
  },
  "password-strength": {
    complexity: "O(p) per update for password length p.",
    seniorAnswer: "The UI score is a usability hint, not security validation. Define server-side policy and avoid logging, storing, or transmitting password unnecessarily.",
    edgeCases: ["International characters", "Whitespace", "Pasting", "Unicode normalization", "Repeated characters"],
    pitfalls: ["Claiming strength equals breach safety", "Password logged in analytics", "Length rules that punish passphrases", "Score based on regex only"],
    followUps: ["How would you integrate breach or entropy APIs?", "How would you avoid password leaks?", "How would you validate server-side?"],
  },
  "file-upload": {
    complexity: "O(f) for f selected files; per-file validation O(1) unless content scanning or hashing.",
    seniorAnswer: "Use accept for UX but validate MIME, extension, size, and actual content server-side. Generate upload URLs or use resumable streaming for production uploads.",
    edgeCases: ["No files", "Duplicate files", "Large files", "Upload cancellation", "Network failure", "Type spoofing"],
    pitfalls: ["Trusting MIME or extension", "Storing huge previews in memory", "No cleanup of object URLs", "Missing request progress"],
    followUps: ["How would you support drag and drop?", "How would you resume a failed upload?", "How would malware scanning be handled?"],
  },
  stepper: {
    complexity: "O(s) render for s steps; validation cost depends on the current step.",
    seniorAnswer: "Separate navigation state from step validity. A stepper does not automatically mean validation or persistence; define backward/forward rules and preserve draft data.",
    edgeCases: ["Direct step navigation", "Invalid skipped step", "Browser back", "Step removal", "Submit double-click"],
    pitfalls: ["Allowing Next without validation", "Resetting completed state", "Using index as route key", "Submitting from every step"],
    followUps: ["How would deep links represent the step?", "How would saved progress work?", "How would submitted data become read-only?"],
  },
  "fetch-abort": {
    complexity: "O(1) controller setup; network cost depends on request volume.",
    seniorAnswer: "Use AbortController or a monotonically increasing request ID. An effect should own request lifecycle, update loading/error atomically, and ignore cancellation.",
    edgeCases: ["Unmount", "Superseded URL", "Network error", "Server error", "Strict Mode replay"],
    pitfalls: ["Catching AbortError as failure", "setState after unmount", "Not invalidating old responses", "Starting duplicate requests"],
    followUps: ["Would you use a request cache or React Query?", "How does cancellation differ from retry?", "How would you test stale-response handling?"],
  },
};
