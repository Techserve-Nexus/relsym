import Link from 'next/link';
import { NAV, SITE } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer-inner">
        <div className="site-footer-brand">
          <Link href="/" aria-label="RELSYM home">
            <img className="logo" src="/brand/logo.png" width="170" height="78" alt="RELSYM" />
          </Link>
          <p>{SITE.tagline}</p>
          <p>Semiconductor CMOS Technology and Design</p>
        </div>
        <nav className="site-footer-nav" aria-label="Footer navigation">
          {NAV.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <div className="site-footer-contact">
          <span>CONTACT US</span>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <Link href="/about#contact">Contact</Link>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">RELSYM on LinkedIn ↗</a>
        </div>
      </div>
    </footer>
  );
}
