# Frontend Technical Interview Repository

A React.js and Next.js interview preparation workspace containing runnable demos, technical explanations, code samples, direct problem links, senior-level follow-ups, and accessibility support.

## Projects

| Project | Technology | Purpose |
|---|---|---|
| [reactjs](./reactjs) | React 19, Vite, TypeScript | Runnable machine-coding demos and conceptual drills |
| [nextjs](./nextjs) | Next.js 16, App Router, TypeScript | Searchable technical interview library |

## Quick Start

### React interview app

```powershell
cd reactjs
npm install
npm run dev
npm test
npm run build
```

The React app is usually available at `http://localhost:5173`.

### Next.js interview app

```powershell
cd nextjs
npm install
npm run dev
npm run build
npm start
```

The Next.js app is available at `http://localhost:3000`.

## React Problem Index

Open:

```text
#/problem-index
```

Direct problem links use:

```text
#/problem/<problem-slug>
```

Examples:

- `#/problem/counter`
- `#/problem/todo-app`
- `#/problem/typeahead`
- `#/problem/effects-lifecycle`

Each React page contains:

- A runnable demo
- Best-answer explanation
- Senior interview framing
- Complexity
- Edge cases
- Common pitfalls
- Likely follow-up questions
- Copyable code

## Next.js Problem Index

- `/` - category-based problem cards
- `/problems` - complete problem index
- `/problems/<id>` - individual problem

Examples:

- `/problems/debounce`
- `/problems/server-component`
- `/problems/parallel-routes`
- `/problems/box-model`

## Repository Structure

```text
frontend-interview-repo/
├── nextjs/
│   ├── app/
│   ├── lib/interviewCatalog.ts
│   ├── proxy.ts
│   └── package.json
└── reactjs/
    ├── src/
    │   ├── App.tsx
    │   ├── problemDetails.ts
    │   ├── seniorInterviewDetails.ts
    │   └── problems/
    └── package.json
```

## React Topics

- Counter
- Todo application
- Accordion
- Accessible tabs
- Native modal dialog
- Debounced search
- Infinite scroll
- Sorting and pagination
- Progress bar
- Star rating
- Traffic light
- Stopwatch
- Form validation
- Shopping cart
- Typeahead
- Theme context
- Password strength
- File upload
- Multi-step stepper
- Fetch cancellation
- Effects and lifecycle
- Custom hooks
- Memoization
- State reducers
- Error boundaries
- Portals
- Suspense
- Testing strategy
- State management
- Reconciliation
- Closures
- Event loop
- Promises
- JavaScript `this`
- Prototypes
- ES modules

## Next.js Topics

- Server and Client Components
- App Router layouts and route groups
- Dynamic routes
- Route handlers
- Server actions
- Search parameters
- Parallel and intercepting routes
- Loading and error UI
- Suspense and streaming
- Metadata
- Proxy
- Caching and revalidation
- Static and dynamic rendering
- Hydration
- Authentication and authorization
- Image and font optimization
- Sitemap and robots

## JavaScript and CSS Topics

- Debounce and throttle
- Deep clone and deep equal
- Two sum
- Nested arrays
- Promise pool
- Retry and backoff
- Group by
- Currying
- Closures
- Event loop
- Prototype chain
- `this` binding
- ES modules
- Semantic HTML
- Flexbox and Grid
- Responsive design
- Container queries
- Positioning and stacking
- Box model and specificity

## Accessibility

Both projects include:

- Semantic landmarks and headings
- Skip links
- Visible keyboard focus
- Screen-reader status text
- Accessible button labels
- Keyboard support for tabs, typeahead, and star rating
- Reduced-motion support
- Forced-colors support

## Testing

The React project uses Vitest and Testing Library:

```powershell
cd reactjs
npm test
```

Tests cover user-visible behavior rather than component implementation details.

## Interview Answer Structure

1. Clarify requirements and constraints.
2. Define state, props, and data ownership.
3. Handle loading, empty, error, and edge states.
4. Implement the smallest correct solution.
5. Add keyboard and accessibility behavior.
6. Discuss complexity and production trade-offs.
7. Explain testing and follow-up scaling.

## Validation

```powershell
cd reactjs
npm run build
npm test

cd ../nextjs
npm run build
```

## Production Security Notes

- Never expose private API keys in client code.
- Authenticate and authorize server actions and route handlers.
- Never replace server validation with browser validation.
- Abort stale requests and prevent stale state updates.
- Never log secrets or passwords.
- Validate file type, size, and content server-side.
