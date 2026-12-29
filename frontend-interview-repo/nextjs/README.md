# Next.js Interview Library

A Next.js App Router technical interview library with 85 direct problem routes, explanations, code samples, categories, and senior-level guidance.

Run this project independently:

```bash
npm install
npm run dev
npm run build
```

## Routes

- `/`: category-based problem index
- `/problems`: complete problem index
- `/problems/<id>`: individual problem

The Next.js home index includes text search and category filters.
- Easy, Medium, and Hard difficulty filters are combined with category search.

Examples:

- `/problems/debounce`
- `/problems/server-component`
- `/problems/parallel-routes`

## Problem view

Each problem displays:

- Best-answer explanation
- Difficulty
- Senior-level talking points
- Interview code
- Copy action

## Structure

- `app/page.tsx`: category-based index
- `app/problems/page.tsx`: complete index
- `app/problems/[id]/page.tsx`: dynamic problem route
- `app/InterviewLibrary.tsx`: search, filters, and problem presentation
- `lib/interviewCatalog.ts`: technical interview catalog
