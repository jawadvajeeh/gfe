# GreatFrontEnd Practice

React 19 + TypeScript + Vite + Vitest + Testing Library.

## Workflow

```bash
npm run new <type> <name>        # scaffold a question
npm run new <greatfrontend-url>  # type + name inferred from the URL
```

| Type  | Example                      | Creates                                              |
| ----- | ---------------------------- | ---------------------------------------------------- |
| `js`  | `npm run new js debounce`    | `solution.ts`, `solution.test.ts`, `README.md`       |
| `dsa` | `npm run new dsa two-sum`    | `solution.ts`, `solution.test.ts`, `README.md`       |
| `ui`  | `npm run new ui "Todo List"` | `App.tsx`, `styles.css`, `App.test.tsx`, `README.md` |
| `sd`  | `npm run new sd news-feed`   | `README.md` (RADIO framework template)               |

Then:

- **JS / DSA** — implement `solution.ts`, paste GFE's tests into `solution.test.ts`
  (`describe` / `test` / `expect` are globals, so GFE tests drop in as-is).
  Run `npm test -- questions/js/debounce` (watch mode).
- **UI** — `npm run dev`, open http://localhost:5173 — every `questions/ui/*/App.tsx`
  shows up in the sidebar automatically (`#/<slug>` to deep-link).
- **System design** — fill in the README sections.

## Scripts

| Script               | What                                    |
| -------------------- | --------------------------------------- |
| `npm run dev`        | UI playground with HMR                  |
| `npm test [-- path]` | Vitest watch mode (optionally filtered) |
| `npm run test:run`   | Run all tests once                      |
| `npm run typecheck`  | `tsc --noEmit`                          |
| `npm run lint`       | ESLint                                  |
| `npm run format`     | Prettier                                |

## Layout

```
questions/
  dsa/<slug>/
  js/<slug>/
  ui/<slug>/
  system-design/<slug>/
scripts/new.mjs       # scaffolder
src/                  # playground shell + test setup
```
