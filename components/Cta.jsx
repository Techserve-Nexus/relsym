import Link from 'next/link';

export default function Cta({ title = 'Put physics behind your reliability decisions.', text, label = 'Talk to RELSYM ↗' }) {
  return (
    <section className="cta">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          {text ? <p className="ctatext">{text}</p> : null}
        </div>
        <Link href="/about#contact" className="button light">{label}</Link>
      </div>
    </section>
  );
}
