import Link from 'next/link';

export default function PageBanner({ eyebrow, title, text, variant, action, image, imageAlt }) {
  return (
    <section className={`page-banner page-banner-${variant}`}>
      <div className="wrap page-banner-inner">
        <div className="page-banner-copy">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{text}</p>
          {action ? <Link className="button page-banner-action" href={action.href}>{action.label}</Link> : null}
        </div>
      </div>
    </section>
  );
}
