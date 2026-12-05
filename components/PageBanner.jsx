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
        {image ? (
          <figure className="page-banner-photo">
            <img src={image} alt={imageAlt} width="1200" height="800" />
            <figcaption>{eyebrow}</figcaption>
          </figure>
        ) : (
          <div className="page-banner-art" aria-hidden="true">
            <svg viewBox="0 0 360 260" role="presentation">
              <path d="M25 130h78l30-54h84l31 54h87M103 130l30 54h84l31-54M103 130l30-54m84 108 31-54" />
              <circle cx="25" cy="130" r="9" />
              <circle cx="103" cy="130" r="9" />
              <circle cx="133" cy="76" r="9" />
              <circle cx="133" cy="184" r="9" />
              <circle cx="217" cy="76" r="9" />
              <circle cx="217" cy="184" r="9" />
              <circle cx="248" cy="130" r="9" />
              <circle cx="335" cy="130" r="9" />
              <rect x="151" y="106" width="48" height="48" rx="8" />
            </svg>
          </div>
        )}
      </div>
    </section>
  );
}
