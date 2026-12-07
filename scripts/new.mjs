#!/usr/bin/env node
/**
 * Scaffold a new practice question.
 *
 *   npm run new <type> <name>     e.g. npm run new js "Debounce"
 *   npm run new <greatfrontend-url>  (type + name inferred from the URL)
 *
 * Types: dsa | js | ui | sd   (aliases: algo, javascript, user-interface, system-design)
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const TYPE_ALIASES = {
  dsa: 'dsa',
  algo: 'dsa',
  algorithms: 'dsa',
  js: 'js',
  javascript: 'js',
  ui: 'ui',
  'user-interface': 'ui',
  sd: 'system-design',
  'system-design': 'system-design',
};

function usage(msg) {
  if (msg) console.error(`\n  ✖ ${msg}\n`);
  console.log(`  Usage:
    npm run new <type> <name>
    npm run new <greatfrontend-question-url>

  Types: dsa | js | ui | sd

  Examples:
    npm run new js debounce
    npm run new ui "Todo List"
    npm run new https://www.greatfrontend.com/questions/javascript/flatten
`);
  process.exit(1);
}

const toSlug = (s) =>
  s
    .trim()
    .toLowerCase()
    .replace(/['"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const toCamel = (slug) => {
  const c = slug.replace(/-([a-z0-9])/g, (_, ch) => ch.toUpperCase());
  return /^[0-9]/.test(c) ? `_${c}` : c;
};

const toTitle = (slug) =>
  slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

// ---- parse args ----------------------------------------------------------
const args = process.argv.slice(2);
if (args.length === 0) usage();

let type;
let slug;
let url = '';

if (/^https?:\/\//.test(args[0])) {
  url = args[0];
  // e.g. /questions/javascript/debounce, /questions/user-interface/todo-list,
  //      /questions/algo/binary-search, /questions/system-design/news-feed-facebook
  const parts = new URL(url).pathname.split('/').filter(Boolean);
  const qi = parts.indexOf('questions');
  const seg = qi >= 0 ? parts.slice(qi + 1) : parts;
  type = TYPE_ALIASES[seg.find((p) => TYPE_ALIASES[p])] ?? TYPE_ALIASES[args[1]];
  slug = toSlug(seg.at(-1) ?? '');
  if (!type)
    usage(`Could not infer type from URL. Pass it explicitly: npm run new <url> <type>`);
} else {
  type = TYPE_ALIASES[args[0]?.toLowerCase()];
  if (!type) usage(`Unknown type "${args[0]}"`);
  slug = toSlug(args.slice(1).join(' '));
}

if (!slug) usage('Missing question name');

const dir = join(root, 'questions', type, slug);
if (existsSync(dir)) {
  console.error(`\n  ✖ Already exists: ${relative(root, dir)}\n`);
  process.exit(1);
}

// ---- templates -----------------------------------------------------------
const fn = toCamel(slug);
const title = toTitle(slug);
const today = new Date().toISOString().slice(0, 10);

const readme = (extra = '') => `# ${title}

- **Link:** ${url || '<paste GreatFrontEnd link>'}
- **Difficulty:** <easy | medium | hard>
- **Status:** in-progress
- **Started:** ${today}

## Problem

<paste / summarize the prompt>

## Approach

${extra}
## Complexity

- Time: O(?)
- Space: O(?)

## Learnings / gotchas

-
`;

const solutionTs = `export default function ${fn}(..._args: unknown[]): unknown {
  // TODO: implement
  throw new Error('Not implemented');
}
`;

const solutionTest = `import ${fn} from './solution';

describe('${fn}', () => {
  test.todo('basic case');
  // Paste GreatFrontEnd's provided tests here — describe/test/expect are global.
  // test('example', () => {
  //   expect(${fn}()).toBe(...);
  // });
});
`;

const uiApp = `import { useState } from 'react';
import './styles.css';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="${slug}">
      <h2>${title}</h2>
      <button onClick={() => setCount((c) => c + 1)}>Clicked {count} times</button>
    </div>
  );
}
`;

const uiCss = `.${slug} {
  font-family: system-ui, sans-serif;
}
`;

const uiTest = `import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('${title}', () => {
  test('renders', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button'));
    expect(screen.getByRole('button')).toHaveTextContent('Clicked 1 times');
  });
});
`;

const sdReadme = `# ${title} — System Design

- **Link:** ${url || '<paste GreatFrontEnd link>'}
- **Status:** in-progress
- **Started:** ${today}

> Framework: RADIO — Requirements, Architecture, Data model, Interface (API), Optimizations

## 1. Requirements

### Functional
-

### Non-functional
- Performance:
- Accessibility:
- Devices / offline:
- i18n:

### Out of scope
-

## 2. Architecture

\`\`\`
[ Server ] <--> [ Client store ] <--> [ View: components ]
\`\`\`

| Component | Responsibility |
| --------- | -------------- |
|           |                |

## 3. Data model

| Entity | Source (server / client) | Fields |
| ------ | ------------------------ | ------ |
|        |                          |        |

## 4. Interface (API)

### Server APIs

| Method | Path | Params | Response |
| ------ | ---- | ------ | -------- |
|        |      |        |          |

### Component APIs (props)

\`\`\`ts
\`\`\`

## 5. Optimizations & deep dives

- **Performance:** (rendering, virtualization, code-splitting, caching)
- **Network:** (pagination: cursor vs offset, debouncing, retries, optimistic updates)
- **UX:** (loading / error / empty states)
- **Accessibility:** (keyboard, ARIA, focus management)
- **Security:** (XSS, CSRF)

## Learnings / gotchas

-
`;

const files = {
  dsa: {
    'solution.ts': solutionTs,
    'solution.test.ts': solutionTest,
    'README.md': readme('<pattern: two pointers / sliding window / BFS / DP / …>\n'),
  },
  js: {
    'solution.ts': solutionTs,
    'solution.test.ts': solutionTest,
    'README.md': readme(),
  },
  ui: {
    'App.tsx': uiApp,
    'styles.css': uiCss,
    'App.test.tsx': uiTest,
    'README.md': readme('<component breakdown, state shape, a11y considerations>\n'),
  },
  'system-design': {
    'README.md': sdReadme,
  },
}[type];

mkdirSync(dir, { recursive: true });
for (const [name, content] of Object.entries(files))
  writeFileSync(join(dir, name), content);

const rel = relative(root, dir).replaceAll('\\', '/');
console.log(`\n  ✔ Created ${rel}/`);
for (const name of Object.keys(files)) console.log(`     ${name}`);
console.log('');
if (type === 'ui') {
  console.log(`  Preview:  npm run dev  →  http://localhost:5173/#/${slug}`);
  console.log(`  Test:     npm test -- ${rel}\n`);
} else if (type !== 'system-design') {
  console.log(`  Test:     npm test -- ${rel}\n`);
}
