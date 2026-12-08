'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV } from '@/lib/site';

const NAV_SUBTITLES = {
  '/': 'Platform overview, products & physics engine',
  '/fabs': 'Process screening, yield learning & monitoring',
  '/fabless': 'Mission-profile aging & targeted signoff',
  '/dtco': 'Pre-silicon PPAR optimization before first wafer',
  '/about': 'Founders, advisors, careers & contact',
};

export default function Header() {
  const path = usePathname() || '/';
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [path]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="nav-bar wrap">
        <Link className="logo-link" href="/" aria-label="RELSYM home">
          <img
            className="logo"
            src="/brand/logo.png"
            width="152"
            height="70"
            alt="RELSYM — Reliable Platform for Reliability Simulation"
          />
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV.map((n) => {
            const active = n.href === '/' ? path === '/' : path === n.href || path.startsWith(n.href + '/');
            return (
              <Link
                key={n.href}
                href={n.href}
                className={active ? 'active' : undefined}
                aria-current={active ? 'page' : undefined}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <Link className="button sm header-cta" href="/about#contact">
            Talk to RELSYM
          </Link>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="mobile-drawer" id="mobile-navigation-drawer">
          <div className="wrap">
            <nav className="mobile-drawer-links" aria-label="Mobile navigation">
              {NAV.map((n) => {
                const active = n.href === '/' ? path === '/' : path === n.href || path.startsWith(n.href + '/');
                return (
                  <Link
                    key={n.href}
                    href={n.href}
                    className={`mobile-drawer-link${active ? ' active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    <div>
                      <strong>{n.label}</strong>
                      <span>{NAV_SUBTITLES[n.href] || ''}</span>
                    </div>
                    <span aria-hidden="true">↗</span>
                  </Link>
                );
              })}
            </nav>
            <Link
              className="button mobile-drawer-cta"
              href="/about#contact"
              onClick={() => setMenuOpen(false)}
            >
              Talk to RELSYM ↗
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
