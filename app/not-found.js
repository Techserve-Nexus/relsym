import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="notfound wrap">
      <span className="eyebrow">404</span>
      <h2 style={{ margin: '0 auto 24px' }}>This page could not be found.</h2>
      <Link href="/" className="button">Back to home ↗</Link>
    </section>
  );
}
