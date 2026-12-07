# GreatFrontEnd practice workspace

Personal practice repo for GreatFrontEnd questions. Stack: React 19, TypeScript (strict), Vite, Vitest (jsdom, globals), Testing Library.

- Questions live in `questions/{dsa,js,ui,system-design}/<slug>/`. Create them with `npm run new <type> <name>` or `npm run new <gfe-url>`, not by hand.
- JS/DSA: default export from `solution.ts`, tests in `solution.test.ts`.
- UI: default-export component from `App.tsx`, styles in `styles.css`; auto-registered in the playground (`src/Playground.tsx`) via `import.meta.glob`.
- This is a learning repo: when asked for help, prefer hints, reviews and explanations over writing full solutions unless explicitly asked.
