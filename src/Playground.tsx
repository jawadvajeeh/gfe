import { Suspense, lazy, useEffect, useMemo, useState, type ComponentType } from 'react';

// Every questions/ui/<slug>/App.tsx is picked up automatically — no registration needed.
const modules = import.meta.glob<{ default: ComponentType }>('../questions/ui/*/App.tsx');

const questions = Object.entries(modules)
  .map(([path, load]) => ({
    slug: path.split('/').at(-2)!,
    Component: lazy(load),
  }))
  .sort((a, b) => a.slug.localeCompare(b.slug));

function useHashSlug() {
  const read = () => decodeURIComponent(window.location.hash.replace(/^#\/?/, ''));
  const [slug, setSlug] = useState(read);
  useEffect(() => {
    const onChange = () => setSlug(read());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return slug;
}

export default function Playground() {
  const slug = useHashSlug();
  const [filter, setFilter] = useState('');
  const active = questions.find((q) => q.slug === slug);
  const visible = useMemo(
    () => questions.filter((q) => q.slug.includes(filter.toLowerCase())),
    [filter],
  );

  return (
    <div className="pg">
      <nav className="pg-nav">
        <h1>UI Questions</h1>
        <input
          className="pg-filter"
          placeholder="Filter…"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <ul>
          {visible.map((q) => (
            <li key={q.slug}>
              <a href={`#/${q.slug}`} aria-current={q.slug === slug ? 'page' : undefined}>
                {q.slug}
              </a>
            </li>
          ))}
        </ul>
        {questions.length === 0 && (
          <p className="pg-empty">
            No UI questions yet. Run <code>npm run new ui &lt;name&gt;</code>.
          </p>
        )}
      </nav>
      <main className="pg-stage">
        {active ? (
          <Suspense fallback={<p>Loading…</p>}>
            {/* key remounts on switch so state never leaks between questions */}
            <active.Component key={active.slug} />
          </Suspense>
        ) : (
          <p className="pg-empty">Pick a question from the sidebar.</p>
        )}
      </main>
    </div>
  );
}
