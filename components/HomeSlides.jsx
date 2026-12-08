'use client';

import Link from 'next/link';
import { useState } from 'react';
import Cta from '@/components/Cta';
import ReliabilityIcon from '@/components/ReliabilityIcon';
import SectionNav from '@/components/SectionNav';

const HOME_NAV = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem-definition', label: 'Problem' },
  { id: 'products', label: 'Products' },
  { id: 'lifecycle', label: 'Lifecycle' },
  { id: 'advantage', label: 'Advantage' },
];

const ARCH_LAYERS = [
  {
    id: 'device',
    step: '01 Technology',
    label: 'Device Aging',
    title: 'Calibrated Device-Aging Analytics',
    desc: 'Separate convoluted BTI, Hot Carrier, and off-state degradation mechanisms from sparse, delayed test data.',
    chips: ['MCAT', 'BAT', 'HCAT', 'OSSAT', 'Delay Correction', 'EOL / VAF / EA'],
    link: { href: '/fabs', text: 'Explore Fab Solutions ↗' },
  },
  {
    id: 'circuit',
    step: '02 Design',
    label: 'Circuit Aging',
    title: 'Workload-Aware Circuit Aging (CARAT)',
    desc: 'Replay real toggle/static activity history, stress/recovery, and DVFS profiles across SPICE and gate-level flows.',
    chips: ['CARAT', 'PDK & EDA Compatible', 'Custom MS', 'Digital STA', 'Mission Profiles'],
    link: { href: '/fabless', text: 'Explore Fabless Solutions ↗' },
  },
  {
    id: 'ppar',
    step: '03 DTCO',
    label: 'PPAR Decision',
    title: 'Physics-Set Margins Before Silicon',
    desc: 'Replace blanket guardbands with targeted margins—optimizing Power, Performance, Area, and Reliability together.',
    chips: ['Pre-Silicon DTCO', 'Targeted Guardbands', 'Lower Field Risk', 'Optimal PPA'],
    link: { href: '/dtco', text: 'Explore DTCO Solutions ↗' },
  },
];

const PPAR = [
  { letter: 'P', name: 'Power', definition: 'Energy consumed to execute a task', direction: '▼ Lower is better', highlight: false },
  { letter: 'P', name: 'Performance', definition: 'How fast it can execute a task', direction: '▲ Higher is better', highlight: false },
  { letter: 'A', name: 'Area', definition: 'Chip size, wafer cost and yield', direction: '▼ Size  ▲ Yield', highlight: false },
  { letter: 'R', name: 'Reliability', definition: 'How long it performs before failing', direction: '▲ Longer is better', highlight: true },
];

const TECHNOLOGY_TOOLS = [
  ['MCAT', 'MOS Capacitor Analysis Tool'],
  ['BAT', 'BTI Analysis Tool'],
  ['HCAT', 'Hot Carrier Analysis Tool'],
  ['OSSAT', 'Off-State Stress Analysis Tool'],
];

const LIFECYCLE = [
  {
    stage: 'Early Pathfinding',
    input: 'MOSCAP data',
    tools: 'MCAT',
    features: ['BTI subcomponent estimation', 'Process impact root-cause analysis'],
    value: ['Process screen before development stage', 'Fewer transistor wafers needed'],
  },
  {
    stage: 'Technology Development',
    input: 'Transistor data',
    tools: 'BAT · HCAT · OSSAT',
    features: [
      'Measurement artifact correction',
      'Decomposition of convoluted aging sub-mechanisms',
      'Process impact root-cause analysis',
    ],
    value: [
      'Reliability parameters correlated to fab process',
      'ML-assisted process-skew selection',
      'Faster learning cycles',
    ],
  },
  {
    stage: 'Production Monitoring',
    input: 'Transistor data',
    tools: 'BAT · HCAT · OSSAT',
    features: [
      'Measurement artifact correction',
      'Sub-mechanism identification (reference from development)',
      'Quick feedback on excursion root cause',
    ],
    value: [
      'Higher test throughput / coverage',
      'Direct pointer to drifted processes',
      'Less line down time',
    ],
  },
  {
    stage: 'Circuit Design',
    input: 'Circuit simulation',
    tools: 'CARAT',
    features: [
      'Functional aging: accurate pin-to-pin delay degradation',
      'Handles dynamic toggle / static, turbo / throttle profiles',
    ],
    value: [
      'Lower guardband margin (timing, power)',
      'Less overdesign (area)',
      'Prevents field-failure risk',
    ],
  },
];

const ADVANTAGES = [
  {
    topic: 'Insight',
    traditional: ['Pass-fail check only', 'No root-cause failure analysis'],
    relsym: ['Accurate root-cause failure analysis', 'Physics-based mechanism separation'],
  },
  {
    topic: 'Process feedback',
    traditional: ['No link from failures to process', 'High wafer cost'],
    relsym: ['ML-assisted process feedback', 'Saves development cost'],
  },
  {
    topic: 'Testing',
    traditional: ['Slower test throughput', 'Lower test coverage'],
    relsym: ['Faster test throughput', 'Higher test coverage'],
  },
  {
    topic: 'Design margin',
    traditional: ['Blanket, workload-unaware guardband', 'Lost PPA margin, field-failure risk'],
    relsym: ['Workload-aware guardband, ML-assisted scale-up', 'Optimal PPA, reduced field-failure risk'],
  },
];

export default function HomeSlides() {
  const [activeLayer, setActiveLayer] = useState(0);
  const [productTab, setProductTab] = useState('tech');
  const [desktopFocus, setDesktopFocus] = useState('both');
  const [lifecycleIdx, setLifecycleIdx] = useState(0);

  const currentLayer = ARCH_LAYERS[activeLayer];
  const currentStage = LIFECYCLE[lifecycleIdx];

  return (
    <div className="home-slides">
      <section className="home-hero">
        <div className="wrap">
          <div className="home-hero-grid">
            <div className="home-hero-copy">
              <div className="hero-badge-row">
                <span className="hero-pill"><i aria-hidden="true" />IIT Bombay Spinout</span>
                <span className="hero-pill">25+ Years Research</span>
              </div>
              <h1>Multi-Scale Reliability Simulation Platform</h1>
              <p className="home-hero-sub">
                Predict transistor aging from device physics to circuit signoff—unlocking higher performance, lower power, and fewer wafer turns for Semiconductor CMOS Technology and Design.
              </p>
              <div className="hero-cta-row">
                <a className="button" href="#products">Explore Platform</a>
                <Link className="button outline" href="/about#contact">Talk to RELSYM ↗</Link>
              </div>
              <div className="hero-vertical-links">
                <span>Built for:</span>
                <Link href="/fabs">Fabs ↗</Link>
                <Link href="/fabless">Fabless ↗</Link>
                <Link href="/dtco">DTCO ↗</Link>
              </div>
            </div>

            <div className="home-hero-visual">
              <img
                src="/images/hero-home.svg"
                alt="CMOS chip with pins and a glowing core ringed by concentric circles"
                width="684"
                height="500"
              />
            </div>
          </div>

          <aside className="hero-arch-card" aria-label="Interactive multi-scale physics engine overview">
            <div className="hero-arch-header">
              <span>PHYSICS → CIRCUIT ENGINE</span>
              <small>Tap layer to inspect</small>
            </div>
            <div className="hero-arch-layout">
              <div className="hero-arch-tabs" role="tablist" aria-label="Architecture layers">
                {ARCH_LAYERS.map((layer, index) => (
                  <button
                    key={layer.id}
                    type="button"
                    role="tab"
                    aria-selected={activeLayer === index}
                    className={`hero-arch-tab${activeLayer === index ? ' is-active' : ''}`}
                    onClick={() => setActiveLayer(index)}
                  >
                    <span>{layer.step}</span>
                    <strong>{layer.label}</strong>
                  </button>
                ))}
              </div>
              <div className="hero-arch-panel" role="tabpanel">
                <h3>{currentLayer.title}</h3>
                <p>{currentLayer.desc}</p>
                <div className="hero-arch-chips">
                  {currentLayer.chips.map((chip) => (
                    <span key={chip}>{chip}</span>
                  ))}
                </div>
                <div className="hero-arch-footer">
                  <span>Reliable Platform for Reliability Simulation™</span>
                  <Link href={currentLayer.link.href}>{currentLayer.link.text}</Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="proof-strip" aria-label="RELSYM key highlights">
        <div className="wrap proof-grid">
          <div className="proof-item">
            <strong>25+ Years</strong>
            <span>Reliability physics research at EE, IIT Bombay</span>
          </div>
          <div className="proof-item">
            <strong>5 Tools</strong>
            <span>MCAT, BAT, HCAT, OSSAT &amp; CARAT</span>
          </div>
          <div className="proof-item">
            <strong>3 Verticals</strong>
            <span>Fabs, Fabless Design &amp; Pre-Silicon DTCO</span>
          </div>
          <div className="proof-item">
            <strong>SINE Incubated</strong>
            <span>RELSYM Solutions Pvt. Ltd. · VC Funded</span>
          </div>
        </div>
      </section>

      <SectionNav items={HOME_NAV} label="Sections" />

      <section className="home-section" id="overview">
        <div className="wrap">
          <div className="section-header">
            <span className="eyebrow">COMPANY OVERVIEW</span>
            <h2>Predicting Chip Aging Before It Causes Failures</h2>
            <p>
              AI demands faster, lower-power compute while automotive chips must run safely for over a decade. RELSYM replaces guesswork guardbands with calibrated physics.
            </p>
          </div>

          <div className="overview-grid">
            <div className="question-card">
              <span className="eyebrow">THE QUESTION BEHIND RELSYM</span>
              <p>
                What if engineers could predict transistor weaknesses before they become failures—and unlock more performance while using less power?
              </p>
              <div className="question-pillars">
                <div>
                  <strong>AI &amp; Data Centers</strong>
                  <span>Cut over-conservative margins to boost speed &amp; lower power</span>
                </div>
                <div>
                  <strong>Automotive &amp; Harsh</strong>
                  <span>Guarantee multi-decade safety without blind overdesign</span>
                </div>
              </div>
            </div>

            <div>
              <div className="overview-summary-cards">
                <article className="overview-fact-card">
                  <span className="overview-fact-badge">01</span>
                  <div>
                    <h3>IIT Bombay Deep-Tech Spinout</h3>
                    <p>Co-founded by Prof. Souvik Mahapatra and Sahana Mukherjee; incubated at SINE, IIT Bombay.</p>
                  </div>
                </article>
                <article className="overview-fact-card">
                  <span className="overview-fact-badge">02</span>
                  <div>
                    <h3>Physics-Based Safety Margins</h3>
                    <p>Replaces empirical blanket guardbands with mechanism-level aging analysis across real workloads.</p>
                  </div>
                </article>
                <article className="overview-fact-card">
                  <span className="overview-fact-badge">03</span>
                  <div>
                    <h3>Fits Existing Fab &amp; EDA Flows</h3>
                    <p>Plugs directly into foundry reliability labs, SPICE netlists, PDKs, and digital timing signoff.</p>
                  </div>
                </article>
              </div>

              <details className="research-expand">
                <summary>Read full research &amp; company background</summary>
                <div className="research-expand-body">
                  <p>
                    RELSYM Solutions Pvt. Ltd. translates more than 25 years of semiconductor reliability research from Prof. Mahapatra’s group at IIT Bombay into production software that analyzes transistor aging and emerging reliability risks.
                  </p>
                  <p>
                    Over-conservative designs leave computing power untapped; aggressive designs risk early degradation. AI chips push margins down to save power, while automotive chips push them up for long-term safety. Both require margins set by physics rather than guesswork.
                  </p>
                </div>
              </details>
            </div>
          </div>

          <div className="market-cards" id="market-solutions">
            <Link href="/fabs" className="market-card">
              <div className="market-card-top">
                <span className="market-card-tag">FABS · FOUNDRY · IDM</span>
                <span className="market-card-icon"><ReliabilityIcon name="layers" /></span>
              </div>
              <h3>Fabs</h3>
              <p>Separate overlapping degradation mechanisms for faster process learning and monitoring.</p>
              <span className="market-card-cta">Explore Fabs ↗</span>
            </Link>
            <Link href="/fabless" className="market-card is-fabless">
              <div className="market-card-top">
                <span className="market-card-tag">FABLESS · CHIP DESIGN</span>
                <span className="market-card-icon"><ReliabilityIcon name="trend" /></span>
              </div>
              <h3>Fabless</h3>
              <p>Workload-aware circuit aging with CARAT across real mission profiles and DVFS.</p>
              <span className="market-card-cta">Explore Fabless ↗</span>
            </Link>
            <Link href="/dtco" className="market-card is-dtco">
              <div className="market-card-top">
                <span className="market-card-tag">PRE-SILICON DTCO</span>
                <span className="market-card-icon"><ReliabilityIcon name="flow" /></span>
              </div>
              <h3>DTCO</h3>
              <p>Bring reliability into Design Technology Co-Optimization before the first wafer.</p>
              <span className="market-card-cta">Explore DTCO ↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="home-section is-tinted" id="problem-definition">
        <div className="wrap">
          <div className="section-header">
            <span className="eyebrow">THE CHALLENGE</span>
            <h2>Problem Definition: From PPA to PPAR</h2>
            <p>
              Treating reliability as a post-design afterthought—covered by blanket guardbands—costs teams performance, power, area, and field safety.
            </p>
          </div>

          <div className="ppar-cards">
            {PPAR.map((item) => (
              <article className={`ppar-card-box${item.highlight ? ' is-highlight' : ''}`} key={item.name}>
                <div className="ppar-card-head">
                  <span className="ppar-badge" aria-hidden="true">{item.letter}</span>
                  <h3>{item.name}</h3>
                </div>
                <p>{item.definition}</p>
                <strong>{item.direction}</strong>
              </article>
            ))}
          </div>

          <div className="causal-chain">
            <article className="causal-box">
              <span className="mini-label">01 · WHAT&apos;S CHANGING</span>
              <h4>Advanced Nodes &amp; AI/HPC Stress</h4>
              <ul className="causal-pills">
                <li>Shrinking PPA gains</li>
                <li>Rising wafer prices</li>
                <li>Reverse Vdd scaling</li>
                <li>Thermal density</li>
              </ul>
            </article>

            <article className="causal-box is-warn">
              <span className="mini-label">02 · TRADITIONAL APPROACH</span>
              <h4>Optimize for PPA Only</h4>
              <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--ink-soft)' }}>
                Reliability is treated as an afterthought, patched late with blanket guardbands.
              </p>
            </article>

            <div className="causal-subgrid">
              <article className="causal-box is-warn">
                <span className="mini-label">03 · PENALTY</span>
                <h4>Lost Design Margin</h4>
                <ul className="causal-pills">
                  <li>Larger cells</li>
                  <li>Extra slack</li>
                  <li>Slower clocks</li>
                  <li>Higher voltage</li>
                </ul>
              </article>
              <article className="causal-box is-risk">
                <span className="mini-label">04 · BUSINESS RISK</span>
                <h4>Field Failures &amp; Returns</h4>
                <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--ink-soft)' }}>
                  Hidden aging risk surfaces years after deployment.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="home-section" id="products">
        <div className="wrap">
          <div className="section-header">
            <span className="eyebrow">RELSYM SOLUTIONS</span>
            <h2>Software Products</h2>
            <p>
              Two physics-based software families: Technology Solutions for fab data intelligence and Design Solutions for PDK/EDA-compatible circuit aging.
            </p>
          </div>

          <div className="product-switcher is-mobile-only" role="tablist" aria-label="Product family filter on mobile">
            <button
              type="button"
              role="tab"
              aria-selected={productTab === 'tech'}
              className={`product-switch-btn${productTab === 'tech' ? ' is-active' : ''}`}
              onClick={() => setProductTab('tech')}
            >
              Technology Solutions (4 Tools)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={productTab === 'design'}
              className={`product-switch-btn${productTab === 'design' ? ' is-active' : ''}`}
              onClick={() => setProductTab('design')}
            >
              Design Solutions (CARAT)
            </button>
          </div>

          <div className="products-desktop-bar" aria-label="Software product focus selector">
            <div className="product-switcher" role="group" aria-label="Filter or focus software products">
              <button
                type="button"
                aria-pressed={desktopFocus === 'both'}
                className={`product-switch-btn${desktopFocus === 'both' ? ' is-active' : ''}`}
                onClick={() => setDesktopFocus('both')}
              >
                Compare Both
              </button>
              <button
                type="button"
                aria-pressed={desktopFocus === 'tech'}
                className={`product-switch-btn${desktopFocus === 'tech' ? ' is-active' : ''}`}
                onClick={() => setDesktopFocus(desktopFocus === 'tech' ? 'both' : 'tech')}
              >
                Technology Solutions (4 Tools)
              </button>
              <button
                type="button"
                aria-pressed={desktopFocus === 'design'}
                className={`product-switch-btn${desktopFocus === 'design' ? ' is-active' : ''}`}
                onClick={() => setDesktopFocus(desktopFocus === 'design' ? 'both' : 'design')}
              >
                Design Solutions (CARAT)
              </button>
            </div>
            <div className="products-flow-caption" aria-hidden="true">
              <span>01 · Device &amp; Fab Data</span>
              <span className="products-flow-arrow">feeds calibrated models →</span>
              <span>02 · Circuit &amp; Signoff</span>
            </div>
          </div>

          <div className="products-dual">
            <article
              className={`product-card${productTab !== 'tech' ? ' is-hidden-mobile' : ''}${
                desktopFocus === 'tech' ? ' is-focused-desktop' : desktopFocus === 'design' ? ' is-dimmed-desktop' : ''
              }`}
              onClick={() => {
                if (desktopFocus !== 'both') setDesktopFocus('tech');
              }}
            >
              <div className="product-card-head">
                <span className="product-card-icon" aria-hidden="true">▥</span>
                <div>
                  <h3>Technology Solutions</h3>
                  <span>Physics-based data analysis tools</span>
                </div>
              </div>
              <span className="mini-label">DATA ANALYSIS TOOLS</span>
              <div className="tool-chips-grid">
                {TECHNOLOGY_TOOLS.map(([name, desc]) => (
                  <div className="tool-chip-row" key={name}>
                    <strong>{name}</strong>
                    <span>{desc}</span>
                  </div>
                ))}
              </div>
              <span className="mini-label">USE CASES (FABS &amp; FABLESS)</span>
              <div className="tag-cloud" style={{ marginBottom: 14 }}>
                <span>Technology development</span>
                <span>PDK</span>
                <span>Line monitor</span>
                <span>Aging Signoff Calculator</span>
              </div>
              <span className="mini-label">BENEFITS</span>
              <ul className="benefit-list">
                <li>Fab ecosystem plugin</li>
                <li>Machine Learning (ML)-assisted process learning</li>
                <li>Increased test coverage</li>
              </ul>
              <div className="product-card-footer">
                <Link href="/fabs" className="product-card-link" onClick={(e) => e.stopPropagation()}>
                  Explore Technology Solutions for Fabs ↗
                </Link>
              </div>
            </article>

            <article
              className={`product-card${productTab !== 'design' ? ' is-hidden-mobile' : ''}${
                desktopFocus === 'design' ? ' is-focused-desktop' : desktopFocus === 'tech' ? ' is-dimmed-desktop' : ''
              }`}
              onClick={() => {
                if (desktopFocus !== 'both') setDesktopFocus('design');
              }}
            >
              <div className="product-card-head">
                <span className="product-card-icon" aria-hidden="true">▦</span>
                <div>
                  <h3>Design Solutions</h3>
                  <span>Physics-based circuit aging simulation</span>
                </div>
              </div>
              <span className="mini-label">SIMULATION TOOL</span>
              <div className="tool-chips-grid">
                <div className="tool-chip-row">
                  <strong>CARAT</strong>
                  <span>Circuit Aging Reliability Analysis Tool</span>
                </div>
              </div>
              <span className="mini-label">COVERAGE &amp; COMPATIBILITY</span>
              <div className="tag-cloud" style={{ marginBottom: 14 }}>
                <span>Digital</span>
                <span>Custom Mixed Signal (MS)</span>
                <span>Library characterization</span>
                <span>Aging sensors</span>
                <span>Real-life mission profiles</span>
                <span>PDK &amp; EDA compatible</span>
              </div>
              <span className="mini-label">USE CASES</span>
              <div className="tag-cloud" style={{ marginBottom: 14 }}>
                <span>Design</span>
                <span>Signoff</span>
                <span>Debug</span>
                <span>DTCO</span>
                <span>DFR</span>
              </div>
              <span className="mini-label">BENEFITS</span>
              <ul className="benefit-list">
                <li>Design ecosystem plugin</li>
                <li>ML-assisted scale-up analysis</li>
                <li>Saves margins and prevents field failures</li>
              </ul>
              <div className="product-card-footer">
                <Link href="/fabless" className="product-card-link" onClick={(e) => e.stopPropagation()}>
                  Explore Design Solutions (CARAT) ↗
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="home-section is-tinted" id="lifecycle">
        <div className="wrap">
          <div className="section-header">
            <span className="eyebrow">LIFECYCLE COVERAGE</span>
            <h2>Software Products Across Every Stage</h2>
            <p>
              Select a semiconductor lifecycle stage to inspect inputs, RELSYM tools, capabilities, and engineering value.
            </p>
          </div>

          <div className="lifecycle-tabs" role="tablist" aria-label="Semiconductor lifecycle stages">
            {LIFECYCLE.map((item, idx) => (
              <button
                key={item.stage}
                type="button"
                role="tab"
                aria-selected={lifecycleIdx === idx}
                className={`lifecycle-tab${lifecycleIdx === idx ? ' is-active' : ''}`}
                onClick={() => setLifecycleIdx(idx)}
              >
                <span>STAGE 0{idx + 1}</span>
                <strong>{item.stage}</strong>
              </button>
            ))}
          </div>

          <article className="lifecycle-detail-card" role="tabpanel">
            <div className="lifecycle-meta-box">
              <span className="mini-label">STAGE 0{lifecycleIdx + 1} · {currentStage.input}</span>
              <h3>{currentStage.stage}</h3>
              <span className="lifecycle-tool-badge">{currentStage.tools}</span>
            </div>

            <div className="lifecycle-col">
              <h4>Key Capabilities</h4>
              <ul>
                {currentStage.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>

            <div className="lifecycle-col is-value">
              <h4>Value Proposition</h4>
              <ul>
                {currentStage.value.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section className="home-section" id="advantage">
        <div className="wrap">
          <div className="section-header">
            <span className="eyebrow">RELSYM ADVANTAGE</span>
            <h2>Physics-Based vs. Empirical Analysis</h2>
            <p>
              How RELSYM transforms root-cause insight, process feedback, test throughput, and design guardbands.
            </p>
          </div>

          <div className="advantage-cards">
            {ADVANTAGES.map((item) => (
              <article className="advantage-card" key={item.topic}>
                <div className="advantage-card-title">{item.topic}</div>
                <div className="advantage-split">
                  <div className="advantage-side is-trad">
                    <span>Traditional Empirical</span>
                    {item.traditional.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                  <div className="advantage-side is-relsym">
                    <span>RELSYM Physics-Based</span>
                    {item.relsym.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="advantage-outcome" role="region" aria-label="Overall comparison summary">
            <span className="advantage-outcome-badge">Overall Impact</span>
            <div className="advantage-outcome-side is-traditional">
              <strong className="advantage-outcome-label">Traditional</strong>
              <span>High cost, multiple PDK revisions, missed market window</span>
            </div>
            <span className="advantage-outcome-divider" aria-hidden="true">→</span>
            <div className="advantage-outcome-side is-relsym">
              <strong className="advantage-outcome-label">RELSYM</strong>
              <span>Lower cost, accurate PDK estimation, faster time to market</span>
            </div>
          </div>
        </div>
      </section>

      <Cta
        title="Put physics behind your reliability decisions."
        text="Benchmark RELSYM on your existing reliability data, custom block, or pre-silicon DTCO decision."
      />
    </div>
  );
}
