const clean = (t) => t.replace(/&amp;/g, '&');

// Renders the deck slides (content from the supplied PPT) as numbered chapters
// with a sticky in-page index, exactly as in relsym-preview.html.
export default function Chapters({ items, label = 'IN THIS SECTION', collapsible = false }) {
  return (
    <div className="technical wrap">
      <aside className="index" aria-label="Page sections">
        <span className="eyebrow">{label}</span>
        {items.map((c) => (
          <a key={c.id} href={`#${c.id}`}>{clean(c.title)}</a>
        ))}
      </aside>
      <div className="chapters">
        {items.map((c) => (
          collapsible ? (
            <details key={c.id} className={`chapter chapter-${c.n} chapter-collapsible`} id={c.id}>
              <summary className="chapter-summary">
                <span>
                  <span className="eyebrow">{String(c.n).padStart(2, '0')} / ENGINEERING</span>
                  <strong>{clean(c.title)}</strong>
                  <span className="chapter-summary-text">{c.summary}</span>
                </span>
              </summary>
              <div className="chapter-body" dangerouslySetInnerHTML={{ __html: c.html }} />
            </details>
          ) : (
            <section key={c.id} className={`chapter chapter-${c.n}`} id={c.id} dangerouslySetInnerHTML={{ __html: c.html }} />
          )
        ))}
      </div>
    </div>
  );
}
