'use client';

import { useEffect, useState } from 'react';
import FabWorkflowSections from '@/components/FabWorkflowSections';
import FablessSections from '@/components/FablessSections';

const REGISTRY = {
  fabs: FabWorkflowSections,
  fabless: FablessSections,
};

export default function UseCaseHub({ family, eyebrow = 'ENGINEERING USE CASES', title = 'Real-World Use Cases', items }) {
  const [activeId, setActiveId] = useState(items[0]?.id || '');
  const Renderer = REGISTRY[family];

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (items.some((item) => item.id === hash)) {
        setActiveId(hash);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [items]);

  if (!Renderer) return null;

  return (
    <section className="usecase-hub" id="use-cases" aria-labelledby="usecase-hub-heading">
      <div className="usecase-hub-top">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2 id="usecase-hub-heading">{title}</h2>
        </div>
      </div>

      <div className="usecase-tabs" role="tablist" aria-label={title}>
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={activeId === item.id}
            className={`usecase-tab${activeId === item.id ? ' is-active' : ''}`}
            onClick={() => setActiveId(item.id)}
          >
            <span>Use Case 0{idx + 1}</span>
            <strong>{item.label}</strong>
          </button>
        ))}
      </div>

      <div className="usecase-panel" role="tabpanel">
        <Renderer id={activeId} />
      </div>
    </section>
  );
}
