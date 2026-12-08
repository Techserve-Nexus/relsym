'use client';

import { useEffect, useRef, useState } from 'react';
import FabWorkflowSections from '@/components/FabWorkflowSections';
import FablessSections from '@/components/FablessSections';

const REGISTRY = {
  fabs: FabWorkflowSections,
  fabless: FablessSections,
};

export default function UseCaseHub({
  family,
  eyebrow = 'ENGINEERING USE CASES',
  title = 'Real-World Use Cases',
  subtitle = 'Select Use Cases to see the details',
  items,
}) {
  const [activeId, setActiveId] = useState(items[0]?.id || '');
  const hubRef = useRef(null);
  const tabRefs = useRef([]);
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

  if (!Renderer || items.length === 0) return null;

  const activeIdx = Math.max(0, items.findIndex((item) => item.id === activeId));
  const prevItem = items[(activeIdx - 1 + items.length) % items.length];
  const nextItem = items[(activeIdx + 1) % items.length];

  const selectUseCase = (targetId, { scrollToTarget = false } = {}) => {
    const nextIdx = items.findIndex((item) => item.id === targetId);
    if (nextIdx === -1) return;

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
    const shouldScroll = scrollToTarget || (isMobile && targetId !== activeId);

    setActiveId(targetId);

    if (shouldScroll && typeof window !== 'undefined') {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const targetEl = isMobile ? tabRefs.current[nextIdx] : hubRef.current;
          if (!targetEl) return;

          const jumpBar = document.querySelector('.section-jump-bar');
          const header = document.querySelector('.site-header');
          const stickyBottom = Math.max(
            jumpBar ? jumpBar.getBoundingClientRect().bottom : 0,
            header ? header.getBoundingClientRect().bottom : 0,
            116,
          );
          const top = window.scrollY + targetEl.getBoundingClientRect().top - stickyBottom - 12;
          const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
          window.scrollTo({ top: Math.max(0, top), behavior });
        });
      });
    }
  };

  return (
    <section className="usecase-hub" id="use-cases" ref={hubRef} aria-labelledby="usecase-hub-heading">
      <div className="usecase-hub-top">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2 id="usecase-hub-heading">{title}</h2>
          {subtitle ? <p className="usecase-hub-subtitle">{subtitle}</p> : null}
        </div>
        <span className="usecase-counter" aria-live="polite">
          0{activeIdx + 1} / 0{items.length}
        </span>
      </div>

      <div className="usecase-layout">
        {items.map((item, idx) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              aria-expanded={isActive}
              aria-controls="usecase-active-panel"
              style={{ '--uc-order': idx * 2 + 1 }}
              className={`usecase-tab${isActive ? ' is-active' : ''}`}
              onClick={() => selectUseCase(item.id)}
            >
              <div className="usecase-tab-text">
                <span>Use Case 0{idx + 1}</span>
                <strong>{item.label}</strong>
              </div>
              <span className="usecase-tab-chevron" aria-hidden="true">
                {isActive ? '−' : '+'}
              </span>
            </button>
          );
        })}

        <div
          id="usecase-active-panel"
          className="usecase-panel"
          role="region"
          aria-label={items[activeIdx]?.label || title}
          style={{ '--uc-panel-order': activeIdx * 2 + 2 }}
        >
          <Renderer id={activeId} />

          <nav className="usecase-bottom-nav" aria-label="Switch use case">
            <div className="usecase-bottom-pills" role="group" aria-label="All use cases">
              {items.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? 'step' : undefined}
                    className={`usecase-pill-btn${isActive ? ' is-active' : ''}`}
                    onClick={() => selectUseCase(item.id, { scrollToTarget: true })}
                  >
                    <span>0{idx + 1}</span>
                    <small>{item.label}</small>
                  </button>
                );
              })}
            </div>

            <div className="usecase-bottom-arrows">
              <button
                type="button"
                className="usecase-step-btn"
                onClick={() => selectUseCase(prevItem.id, { scrollToTarget: true })}
              >
                <span aria-hidden="true">←</span>
                <div>
                  <small>Previous</small>
                  <strong>{prevItem.label}</strong>
                </div>
              </button>
              <button
                type="button"
                className="usecase-step-btn is-next"
                onClick={() => selectUseCase(nextItem.id, { scrollToTarget: true })}
              >
                <div>
                  <small>Next Use Case</small>
                  <strong>{nextItem.label}</strong>
                </div>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </nav>
        </div>
      </div>
    </section>
  );
}
