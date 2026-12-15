/**
 * headings: [{ id, text, level }] where level is 2 or 3.
 * Renders nothing for fewer than 3 headings (a short article does not need one).
 */
export default function TableOfContents({ headings = [], className = "" }) {
  if (headings.length < 3) return null;

  return (
    <nav aria-label="Table of contents" className={`rounded-2xl bg-mist p-6 ${className}`}>
      <h2 className="eyebrow">In this guide</h2>
      <ol className="mt-4 space-y-2.5 text-sm">
        {headings.map((h) => (
          <li key={h.id} className={h.level === 3 ? "pl-4" : ""}>
            <a href={`#${h.id}`} className="text-graphite transition-colors hover:text-ink">
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
