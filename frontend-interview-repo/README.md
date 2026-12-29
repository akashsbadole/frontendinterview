# Senior Frontend, React.js, and Next.js Interview Repository

This repository has two independent projects:

- `nextjs/`: searchable interview library with explanations and code on the same screen
- `reactjs/`: runnable React/Vite machine-coding problems

## Run Next.js

```bash
cd nextjs
npm install
npm run dev
npm run build
```

Open `http://localhost:3000`.

## Run React

```bash
cd reactjs
npm install
npm run dev
npm test
npm run build
```

## Problems

| Folder | Interview topic |
|---|---|
| `01-counter` | State updates and functional state |
| `02-todo-app` | Lists, forms, controlled inputs, immutable updates |
| `03-accordion` | Conditional content and accessible expansion |
| `04-tabs` | ARIA tabs and keyboard navigation |
| `05-modal` | Native dialog, focus behavior, Escape handling |
| `06-debounced-search` | Custom hooks and debouncing |
| `07-infinite-list` | Intersection Observer and loading boundaries |
| `08-paginated-table` | Sorting, pagination, and derived state |
| `09-progress-bar` | ARIA progress and controlled range input |
| `10-star-rating` | Hover, selection, radiogroup semantics |
| `11-traffic-light` | Timers and effect cleanup |
| `12-stopwatch` | Refs, elapsed time, start/pause/reset |
| `13-form-validation` | Controlled form state and validation |
| `14-shopping-cart` | Derived totals and immutable cart state |
| `15-typeahead` | Combobox keyboard behavior |
| `16-theme-context` | Context and provider design |
| `17-password-strength` | Derived memoized validation state |
| `18-file-upload` | File input and client validation |
| `19-stepper` | Multi-step workflow |
| `20-fetch-abort` | Effect cleanup and request cancellation |

## Next.js coverage

The `nextjs/` project contains:

- Server Components and Client Components
- Dynamic routes and generated metadata
- Route handlers
- Suspense and loading/error boundaries
- Server actions
- Proxy and login routing
- Not-found handling


## Senior-Level Interview Expectations

- Explain requirements before implementation.
- Separate domain data, UI state, and derived values.
- Handle loading, empty, error, and stale-result states.
- Use stable keys and avoid index keys for reorderable lists.
- Clean up timers, subscriptions, observers, and requests.
- Use semantic HTML before custom ARIA.
- Test behavior, not implementation details.
- Explain complexity and production trade-offs.
