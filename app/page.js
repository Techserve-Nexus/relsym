import Link from 'next/link';
import Hero from '@/components/Hero';
import Chapters from '@/components/Chapters';
import Cta from '@/components/Cta';
import chapters from '@/lib/chapters.json';

export const metadata = { title: { absolute: 'RelSym | Semiconductor Reliability Intelligence' } };

// Slide 1 — "At a glance"
const GLANCE = [
  ['October 2025', 'Incorporated'],
  ['IIT Bombay (Mumbai, India)', 'Incubated'],
  ['From IIT Bombay', 'Exclusive licensing rights'],
  ['Indian VC funds', 'Venture funded'],
  ['Mahapatra group, EE, IIT Bombay', '25+ years of R&D'],
  ['Published with leading industrial partners', 'Results validated'],
  ['Foundry, Fabless, IDM, EDA, Fab-Tool', 'Industry engagement'],
  ['Reliable Platform for Reliability Simulation', 'RelSym™'],
];

// Slide 2 — Problem definition
const PPAR = [
  ['P', 'Power', 'How much it consumes to execute a task', '▼ Lower is better'],
  ['P', 'Performance', 'How fast it can execute a task', '▲ Higher is better'],
  ['A', 'Area', 'Chip size, cost and yield', '▼ Size & cost   ▲ Yield'],
  ['R', 'Reliability', 'How long it can perform before failing', '▲ Longer is better'],
];

export default function Home() {
  return (
    <>
      <Hero
        eyebrow="IIT BOMBAY SPINOUT / SEMICONDUCTOR CMOS"
        title="Multi-Scale Reliability Simulation Platform"
        variant="home"
        image="/images/wafer-process.jpg"
        imageAlt="Gloved engineer handling a silicon wafer in semiconductor processing equipment"
        imageLabel="SILICON WAFER / PROCESSING"
        imageCredit={{
          href: 'https://commons.wikimedia.org/wiki/File:A_semiconductor_wafer_being_removed_from_processing_equipment.jpg',
          text: 'Purdue Engineering · CC BY 4.0 (cropped)',
        }}
        actions={
          <>
            <Link href="/fabs" className="button">Fabs</Link>
            <Link href="/fabless" className="button outline">Fabless</Link>
            <Link href="/dtco" className="button outline">DTCO</Link>
          </>
        }
      >
        <p>Semiconductor CMOS Technology and Design. Physics-based reliability intelligence from technology development to workload-aware chip design.</p>
      </Hero>

      <div className="stats wrap" aria-label="RelSym at a glance">
        {GLANCE.map(([strong, label]) => (
          <div key={label}><strong>{strong}</strong><span>{label}</span></div>
        ))}
      </div>

      <section className="section wrap" id="problem">
        <span className="eyebrow">02 / PROBLEM DEFINITION</span>
        <h2>Reliability is the fourth dimension.</h2>
        <p className="lead problem-intro">Every chip balances power, performance, area and reliability. Advanced nodes and AI / HPC make that trade-off harder.</p>
        <details className="problem-details">
          <summary>Explore the PPAR trade-offs and what’s changing</summary>
          <div className="problem-content">
            <div className="four">
              {PPAR.map(([letter, name, def, dir]) => (
                <div key={name}><span>{letter}</span><h3>{name}</h3><p>{def}</p><small>{dir}</small></div>
              ))}
            </div>
            <div className="flow">
              <div><small>WHAT’S CHANGING</small><strong>Advanced nodes</strong><p>Shrinking performance / power gains • Rising wafer price</p></div>
              <div><small>WHAT’S CHANGING</small><strong>AI / HPC demand</strong><p>Reverse supply-voltage scaling • Thermal issues</p></div>
              <div className="alt"><small>TRADITIONAL APPROACH</small><strong>Optimize for PPA</strong><p>Reliability is an afterthought, managed by guardbands</p></div>
              <div><small>CONSEQUENCE</small><strong>Penalty</strong><p>Performance, power &amp; area lost to guardbands</p></div>
              <div><small>CONSEQUENCE</small><strong>Risk</strong><p>Failure in the field, product returns</p></div>
            </div>
            <p className="lead">Advanced nodes and AI / HPC demand increase the cost of traditional guardbands: lost PPA and field-failure risk.</p>
          </div>
        </details>
      </section>

      <Chapters items={chapters.home} label="PRODUCTS &amp; ADVANTAGE" collapsible />

      <section className="section wrap" id="explore">
        <span className="eyebrow">07 / EXPLORE</span>
        <h2>Technology, resources and the team behind it.</h2>
        <p className="explore-hint">Swipe to explore technology, resources and the team.</p>
        <div className="bento" aria-label="Explore technology, resources and the team">
          <Link href="/technology" className="tile tile-tech">
            <span className="eyebrow">TECHNOLOGY</span>
            <h3>Physics-based reliability from device to circuit</h3>
            <ol className="chain">
              <li>Device physics</li><li>Aging models</li><li>Circuit behavior</li><li>Engineering decisions</li>
            </ol>
            <p>BTI · HCD · Off-state stress — mechanism-level insight that complements existing compact models and EDA flows.</p>
            <span className="tilego">Explore technology</span>
          </Link>
          <Link href="/resources" className="tile tile-res">
            <img className="tile-resource-image" src="/images/circuit-board.jpg" alt="Close-up photograph of a processor and circuit-board traces" />
            <div className="tile-copy">
              <span className="eyebrow">RESOURCES</span>
              <h3>Research and engineering insights</h3>
              <p>Clear perspectives on semiconductor aging, operating history and reliability trade-offs.</p>
              <span className="resource-topics">Articles <i /> Publications <i /> News</span>
              <span className="tilego">Browse resources</span>
            </div>
          </Link>
          <Link href="/about" className="tile tile-about">
            <img src="/team/founder.jpg" width="450" height="600" alt="Portrait of Prof. Souvik Mahapatra, Lead Technical Founder" />
            <span className="bigfact">25+</span>
            <span className="eyebrow">ABOUT RELSYM</span>
            <h3>Years of semiconductor reliability research.</h3>
            <p>IIT Bombay spinout · Lead Technical Founder Prof. Souvik Mahapatra · Team, advisors and contact.</p>
            <span className="tilego">Meet the team</span>
          </Link>
        </div>
      </section>

      <Cta />
    </>
  );
}
