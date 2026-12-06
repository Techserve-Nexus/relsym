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
      </div>
    </section>
  );
}
