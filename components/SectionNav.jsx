'use client';

import { useEffect, useState } from 'react';

export default function SectionNav({ items, label = 'Jump to' }) {
  const [activeId, setActiveId] = useState(items[0]?.id || '');

  useEffect(() => {
    const elements = items.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -60% 0px', threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className="section-jump-bar" aria-label="Page section navigation">
      <div className="wrap section-jump-inner">
        <span className="section-jump-label">{label}</span>
        {items.map((item, idx) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`section-jump-pill${activeId === item.id ? ' is-active' : ''}`}
            onClick={() => setActiveId(item.id)}
          >
            <b>0{idx + 1}</b>
            <span>{item.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
