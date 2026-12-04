import Link from 'next/link';
import { SITE } from '@/lib/site';

export default function Footer() {
  return (
    <footer>
      <div className="wrap footer">
        <div>
          <img className="logo" src="/brand/logo.png" width="170" height="78" alt="RelSym" />
          <p>
            Physics-based reliability intelligence.<br />
            {SITE.address.slice(1).join(' · ')} · Global semiconductor markets
          </p>
        </div>
        <div>
          <b>Solutions</b>
          <Link href="/fabs">Fabs</Link>
          <Link href="/fabless">Fabless</Link>
          <Link href="/dtco">DTCO</Link>
        </div>
        <div>
          <b>Company</b>
          <Link href="/technology">Technology</Link>
          <Link href="/resources">Resources</Link>
          <Link href="/about">About</Link>
          <Link href="/about#contact">Contact</Link>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
      </div>
      <div className="wrap fine">
        <span>© {new Date().getFullYear()} RelSym. All rights reserved.</span>
        <span>Powered by <a href="https://techservenexus.com/" target="_blank" rel="noopener noreferrer">Techserve Nexus</a></span>
      </div>
    </footer>
  );
}
