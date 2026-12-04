import Hero from '@/components/Hero';
import Cta from '@/components/Cta';

export const metadata = {
  title: 'Resources',
  description: 'Articles, prior publications and news from RelSym on semiconductor reliability, aging and guardbanding.',
};

const FUTURE = [
  'Why Average Duty Cycle Is Not Enough for Circuit Aging',
  'BTI, HCD and Off-State Stress: Why Aging Mechanisms Need to Be Separated',
  'From Device Reliability to Circuit Aging',
  'Reliability in the AI Era: The PPA Cost of Conservative Margins',
  'Why DVFS Makes Circuit Aging More Complicated',
  'Reliability Modeling at Advanced Nodes',
  'What Foundries Can Learn From Physics-Based Reliability Analysis',
];
const PUBS = ['BTI', 'HCD', 'Off-state degradation', 'Transistor modeling', 'Circuit aging', 'DTCO', 'Workload effects'];

export default function Resources() {
  return (
    <>
      <Hero
        eyebrow="RESOURCES"
        title="Research and engineering insights"
        variant="resources"
        image="/images/hero-resources.svg"
        imageAlt="Illustration of a research notebook, semiconductor traces and reliability data"
        imageLabel="RESEARCH / INSIGHT"
        imageCaption="RESOURCES"
      >
        <p>Explore the physical mechanisms and engineering trade-offs behind semiconductor reliability.</p>
      </Hero>

      <section className="section wrap">
        <span className="eyebrow">ARTICLES</span>
        <h2>The Hidden Cost of Semiconductor Reliability: Why the Industry Needs to Move Beyond Blanket Guardbanding</h2>
        <figure className="resource-feature">
          <img className="resource-feature-image" src="/images/wafer-process.jpg" alt="Engineer handling a silicon wafer in semiconductor processing equipment" />
          <figcaption>
            Photo: Purdue Engineering, cropped from a CC BY 4.0 video via{' '}
            <a href="https://commons.wikimedia.org/wiki/File:A_semiconductor_wafer_being_removed_from_processing_equipment.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>.
          </figcaption>
        </figure>
        <article className="article">
          <p>Traditional guardbanding protects against uncertainty in aging, but conservative assumptions can consume performance, power and area. Advanced nodes and dynamic workloads make these trade-offs increasingly important.</p>
          <h3>Why operating history matters</h3>
          <p>Toggle and static sequences, stress and recovery, voltage and temperature history can influence degradation. An average duty cycle may not capture these effects.</p>
          <h3>From blanket margins to targeted decisions</h3>
          <p>Physics-based models can connect device degradation to circuit behavior, supporting more targeted analysis of critical blocks and paths.</p>
        </article>
      </section>

      <section className="section wrap">
        <span className="eyebrow">FUTURE ARTICLE TOPICS</span>
        <h2>Coming next</h2>
        <div className="deckgrid" style={{ marginTop: 25 }}>
          {FUTURE.map((t, i) => (
            <div className="detail" key={t}><p><b style={{ color: 'var(--blue)' }}>0{i + 1}</b>&nbsp; {t}</p></div>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <span className="eyebrow">PRIOR PUBLICATIONS</span>
        <h2>Selected publications</h2>
        <p className="lead">Selected publications are curated around the topics below. Prof. Souvik Mahapatra’s full publication record is on Google Scholar.</p>
        <ul className="tags">{PUBS.map((p) => <li key={p}>{p}</li>)}</ul>
        <p style={{ marginTop: 25 }}>
          <a className="button" href="https://scholar.google.com/citations?user=5j5CLuEAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">Google Scholar profile ↗</a>
        </p>
      </section>

      <section className="section wrap">
        <span className="eyebrow">NEWS</span>
        <h2>Announcements</h2>
        <p className="lead">Funding, conferences, public customer or partner announcements, product releases and hiring.</p>
      </section>

      <Cta />
    </>
  );
}
