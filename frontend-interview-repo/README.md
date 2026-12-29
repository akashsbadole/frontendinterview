# Frontend Technical Interview Repository

A React.js and Next.js interview preparation workspace with runnable demos, technical explanations, code samples, direct links, senior-level follow-ups, and accessibility support.

## Projects

| Project | Technology | Coverage |
|---|---|---|
| [reactjs](./reactjs) | React 19, Vite, TypeScript | 52 runnable and conceptual interview problems |
| [nextjs](./nextjs) | Next.js 16, App Router, TypeScript | 85 searchable technical interview problems |

## Quick Start

### React

```powershell
cd reactjs
npm install
npm run dev
```

Open `http://localhost:5173`.

React problem index:

```text
#/problem-index
```

The React index includes title and slug search, a live result count, and a clear button.
React problem pages include implementation, full source, test, edge-case, and follow-up code views.
Both indexes support Easy, Medium, and Hard difficulty filters.

### Next.js

```powershell
cd nextjs
npm install
npm run dev
```

Open `http://localhost:3000`.

Next.js problem routes:

- `/`
- `/problems`
- `/problems/<id>`

The Next.js homepage includes title, ID, explanation, and talking-point search plus category filters.

## JavaScript Coverage

The JavaScript catalog includes:

- var, let, and const
- Hoisting and the temporal dead zone
- Scope and lexical scope
- Execution context and the call stack
- Closures
- `this`, call, apply, and bind
- Prototype chains
- ES modules
- Strict equality and type coercion
- Destructuring, spread, and rest
- Optional chaining and nullish coalescing
- Array, Map, Set, WeakMap, and WeakSet
- Array and object methods
- Iterators and generators
- Promise, async/await, microtasks, and tasks
- Promise.all, allSettled, and race
- Debounce and throttle
- Deep clone and deep equal
- Two sum and nested array flattening
- Promise pools and retry/backoff
- AbortController
- Web and service workers
- IndexedDB and browser storage
- Regular expressions
- Typed arrays and ArrayBuffer
- Proxy and Reflect
- Garbage collection

## React Coverage

- State and controlled components
- Todo, counter, accordion, tabs, and modal
- Debounced search and infinite scroll
- Sorting and pagination
- Form and file handling
- Typeahead
- Context and state management
- Effects and cleanup
- Custom hooks
- Memoization
- Reducers
- Suspense and error boundaries
- Portals
- Testing
- Reconciliation

## Next.js Coverage

- Server and Client Components
- App Router layouts and route groups
- Dynamic routes
- Route handlers
- Server actions
- Search parameters
- Parallel and intercepting routes
- Loading and error UI
- Streaming and Suspense
- Metadata
- Proxy
- Caching and revalidation
- Static and dynamic rendering
- Authentication and authorization
- Image and font optimization
- Sitemap and robots

## HTML and CSS Coverage

- Semantic HTML
- Flexbox and Grid
- Responsive design
- Container queries
- Positioning and stacking
- Box model and specificity

## Accessibility

Both projects include:

- Skip links
- Visible keyboard focus
- Semantic landmarks
- ARIA relationships where native HTML is insufficient
- Screen-reader status text
- Keyboard support for tabs and typeahead
- Reduced-motion support
- Forced-colors support

## Validation

React:

```powershell
cd reactjs
npm run build
npm test
```

Next.js:

```powershell
cd nextjs
npm run build
```

## Deploy Both Projects to Vercel

This repository has two independent applications. Create two Vercel projects from the same Git repository:

### 1. React project

1. Import the repository in Vercel.
2. Set **Root Directory** to `reactjs`.
3. Confirm framework preset **Vite**.
4. Add environment variable:

```text
VITE_NEXT_APP_URL=https://your-nextjs-project.vercel.app
```

5. Deploy. The React app will use `dist/` and serve hash routes from `index.html`.

### 2. Next.js project

1. Create another Vercel project from the same repository.
2. Set **Root Directory** to `nextjs`.
3. Confirm framework preset **Next.js**.
4. Add environment variable:

```text
NEXT_PUBLIC_REACT_APP_URL=https://your-react-project.vercel.app
```

5. Deploy.

When both environment variables are configured, each homepage links directly to the other deployment.

## Interview Answer Structure

1. Clarify requirements and constraints.
2. Define state, props, and data ownership.
3. Handle loading, empty, error, and edge states.
4. Implement the smallest correct solution.
5. Add keyboard and accessibility behavior.
6. Discuss complexity and production trade-offs.
7. Explain testing and follow-up scaling.
