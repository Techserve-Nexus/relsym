import Link from 'next/link';

export default function PageBanner({
  eyebrow,
  title,
  text,
  variant,
  action,
  image,
  imageAlt,
  highlights,
}) {
  return (
    <section className={`page-banner page-banner-${variant}`}>
      <div className="wrap page-banner-inner">
        <div className="page-banner-copy">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{text}</p>
          {highlights && highlights.length > 0 ? (
            <div className="page-banner-highlights">
              {highlights.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          ) : null}
          {action ? (
            <Link className="button page-banner-action" href={action.href}>
              {action.label}
            </Link>
          ) : null}
        </div>
        {image ? (
          <div className="page-banner-visual">
            <img src={image} alt={imageAlt || title} width="600" height="435" />
          </div>
        ) : null}
      </div>
    </section>
  );
}
