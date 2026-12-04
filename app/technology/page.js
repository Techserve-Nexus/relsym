import Link from 'next/link';
import Hero from '@/components/Hero';
import Cta from '@/components/Cta';

export const metadata = {
  title: 'Technology',
  description: 'Physics-based reliability from device to circuit: BTI, hot carrier and off-state aging, stress and recovery, and mission profiles.',
};

const MECHANISMS = [
  ['BTI', 'Bias Temperature Instability', 'Gate-bias driven degradation with stress and recovery behavior'],
  ['HCD', 'Hot Carrier Degradation', 'Localized degradation driven by energetic carriers under switching / high-field conditions'],
  ['Off-State Stress', 'Off-state bias', 'Drain-driven degradation and leakage mechanisms under off-state bias conditions'],
];
const BRIDGE = ['Reliability Measurements', 'Physics-Based Device Models', 'Aged Device Parameters', 'Circuit Simulation', 'Timing / Performance / Margin'];
const PROFILE = ['Switching activity', 'Static periods', 'Workload history', 'Voltage', 'Temperature', 'DVFS', 'Turbo / throttle behavior'];
const TOOLS = [
  ['MCAT', 'MOS Capacitor Analysis Tool', 'Early pathfinding · MOSCAP data', '/fabs'],
  ['BAT', 'BTI Analysis Tool', 'Technology development & production monitoring', '/fabs'],
  ['HCAT', 'Hot Carrier Analysis Tool', 'Technology development & production monitoring', '/fabs'],
  ['OSSAT', 'Off State Stress Analysis Tool', 'Technology development & production monitoring', '/fabs'],
  ['CARAT', 'Circuit Aging Reliability Analysis Tool', 'Circuit design · Digital, Custom MS, Library, Aging sensors', '/fabless'],
];

export default function Technology() {
  return (
    <>
      <Hero
        eyebrow="TECHNOLOGY"
        title="Physics-based reliability from device to circuit"
        variant="technology"
        image="/images/hero-technology.svg"
        imageAlt="Illustration of semiconductor device layers and measured reliability signals"
        imageLabel="DEVICE / PHYSICS"
        imageCaption="TECHNOLOGY"
      >
        <p>Mechanism-level insight that complements existing compact models and EDA workflows.</p>
      </Hero>

      <section className="section wrap">
        <span className="eyebrow">SEMICONDUCTOR AGING MECHANISMS</span>
        <h2>Understand the physical causes</h2>
        <div className="three">
          {MECHANISMS.map(([h, sub, p]) => (
            <div className="solution" key={h}>
              <img className={`mechanism-art mechanism-${h.toLowerCase().replace(/[^a-z]+/g, '-')}`} src="/images/hero-technology.svg" alt="" aria-hidden="true" />
              <small>{sub.toUpperCase()}</small>
              <h3>{h}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <div className="contactgrid" style={{ gridTemplateColumns: '1fr 1fr' }}>
          <div>
            <span className="eyebrow">WHY PHYSICS MATTERS</span>
            <h2>Mechanism-level insight, not just a fit.</h2>
            <p className="lead">RelSym uses physics-based degradation modeling to add mechanism-level insight and improve reliability prediction, while complementing existing compact models and EDA flows.</p>
          </div>
          <div>
            <span className="eyebrow">STRESS AND RECOVERY</span>
            <h2>Aging depends on operating history.</h2>
            <p className="lead">Stress, recovery and the sequence of activity can matter in addition to average duty cycle.</p>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <span className="eyebrow">DEVICE-TO-CIRCUIT BRIDGE</span>
        <h2>A continuous physics chain</h2>
        <div className="flow">
          {BRIDGE.map((b, i) => (
            <div key={b}><small>0{i + 1}</small><strong>{b}</strong></div>
          ))}
        </div>
        <p className="banner">One universal physics framework: BTI, Hot Carrier and off-state — TCAD device aging carried into every CARAT circuit simulation.</p>
      </section>

      <section className="section wrap">
        <span className="eyebrow">MISSION PROFILES</span>
        <h2>Real operating histories drive the analysis</h2>
        <ul className="tags">{PROFILE.map((p) => <li key={p}>{p}</li>)}</ul>
      </section>

      <section className="section wrap">
        <span className="eyebrow">THE TOOL FAMILY</span>
        <h2>One physics, five tools</h2>
        <div className="solutionlist">
          {TOOLS.map(([abbr, full, use, href], i) => (
            <Link key={abbr} href={href} className="solution">
              <span className="num">0{i + 1}</span>
              <div><small>{use}</small><h3>{abbr}</h3><p>{full}</p></div>
              <span className="go" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <Cta />
    </>
  );
}
