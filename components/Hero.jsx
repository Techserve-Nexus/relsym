export default function Hero({ eyebrow, title, children, actions, variant = 'home', image = '/images/wafer.webp', imageAlt = 'Illustration of a semiconductor wafer and device structures', imageLabel = 'SEMICONDUCTOR RELIABILITY', imageCaption = 'ENGINEERING VISUALIZATION', imageCredit }) {
  return (
    <section className={`hero hero-${variant}`}>
      <div className="wrap heroGrid">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          {children}
          {actions ? <div className="actions">{actions}</div> : null}
        </div>
        <figure className="visual">
          <img src={image} width="1200" height="900" alt={imageAlt} />
          <figcaption>
            <span>{imageLabel}</span>
            {imageCredit ? (
              <a href={imageCredit.href} target="_blank" rel="noopener noreferrer">{imageCredit.text}</a>
            ) : (
              <span>{imageCaption}</span>
            )}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
