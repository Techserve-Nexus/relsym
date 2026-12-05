'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV } from '@/lib/site';

export default function Header() {
  const path = usePathname() || '/';
  return (
    <header>
      <div className="nav wrap">
        <Link href="/" aria-label="RELSYM home">
          <img className="logo" src="/brand/logo.png" width="170" height="78" alt="RELSYM — Reliable Platform for Reliability Simulation" />
        </Link>
        <nav aria-label="Main navigation">
          {NAV.map((n) => {
            const active = path === n.href || path.startsWith(n.href + '/');
            return (
              <Link key={n.href} href={n.href} className={active ? 'active' : undefined} aria-current={active ? 'page' : undefined}>
                {n.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
