import Hero from '@/components/Hero';
import Chapters from '@/components/Chapters';
import Cta from '@/components/Cta';

function Section({ s }) {
  return (
    <section className="section wrap">
      <span className="eyebrow">{s.eyebrow}</span>
      <h2>{s.title}</h2>
      {s.lead ? <p className="lead">{s.lead}</p> : null}
      {s.type === 'list' && (
        <div className="deckgrid" style={{ marginTop: 25 }}>
          {s.items.map((i) => <div className="detail" key={i}><p>{i}</p></div>)}
        </div>
      )}
      {s.type === 'cards' && (
        <div className="three">
          {s.items.map((c) => (
            <div className="solution" key={c.h}>
              <small>{c.tag.toUpperCase()}</small>
              <h3>{c.h}</h3>
              {c.sub ? <p className="sub">{c.sub}</p> : null}
              <p>{c.p}</p>
            </div>
          ))}
        </div>
      )}
      {s.type === 'flow' && (
        <div className="flow">
          {s.cols.map((c) => (
            <div key={c.h} className={c.alt ? 'alt' : undefined}>
              <small>{c.h.toUpperCase()}</small>
              <ul className="flowlist">{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default function SolutionPage({ data, chapters }) {
  return (
    <>
      <Hero
        eyebrow={data.hero.eyebrow}
        title={data.hero.title}
        variant={data.hero.variant}
        image={data.hero.image}
        imageAlt={data.hero.imageAlt}
        imageLabel={data.hero.imageLabel}
        imageCaption={data.hero.imageCaption}
        imageCredit={data.hero.imageCredit}
      >
        <p>{data.hero.text}</p>
      </Hero>
      {data.sections.map((s) => <Section key={s.eyebrow} s={s} />)}
      <Chapters items={chapters} />
      <Cta title={data.cta.title} text={data.cta.text} />
    </>
  );
}
