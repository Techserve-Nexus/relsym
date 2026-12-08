function SectionFrame({ id, title, intro, lead, description, className = '', children }) {
  return (
    <section className={`web-section dtco-section ${className}`} id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {lead ? <p className="section-lead-box">{lead}</p> : null}
      {description ? <p className="section-subdesc">{description}</p> : null}
      {intro ? (
        <details className="context-toggle">
          <summary>Engineering context</summary>
          <p>{intro}</p>
        </details>
      ) : null}
      {children}
    </section>
  );
}

const pparDimensions = [
  ['P', 'Power', 'Energy consumed to complete a task.', 'Lower is better'],
  ['P', 'Performance', 'How quickly the design completes a task.', 'Higher is better'],
  ['A', 'Area', 'Chip footprint, cost and manufacturing yield.', 'Smaller area; stronger yield'],
  ['R', 'Reliability', 'How consistently the design performs throughout its lifetime.', 'Longer lifetime is better'],
];

const marketDrivers = [
  ['Advanced nodes', 'Smaller performance and power gains, with rising wafer costs.'],
  ['AI / HPC demand', 'Higher workloads intensify voltage and thermal stress.'],
];

const developmentStages = [
  {
    name: 'Technology pathfinding',
    inputs: 'TCAD · short-loop data',
    decisions: 'Device architecture, gate stack and Vdd targets',
    cost: 'Low',
    status: 'With RELSYM: aging-aware from here',
    tone: 'early',
  },
  {
    name: 'Technology development',
    inputs: 'Transistor data · early PDK',
    decisions: 'Process recipe, reliability specifications and PDK aging models',
    cost: 'Medium',
  },
  {
    name: 'Design',
    inputs: 'PDK · SPICE · STA',
    decisions: 'Libraries, Vt mix and design guardbands',
    cost: 'High',
  },
  {
    name: 'Silicon and qualification',
    inputs: 'Product test · High Temperature Operating Life (HTOL)',
    decisions: 'Field margin and product-return response',
    cost: 'Very high',
    status: 'Today: aging known here',
    tone: 'late',
  },
];

const agingMechanisms = [
  ['BTI', 'Pre- and post-BTI device behavior'],
  ['Hot Carrier', 'Pre- and post-Hot Carrier device behavior'],
  ['Off-state', 'Pre- and post-off-state device behavior'],
];

const agingTools = [
  ['BAT', 'BTI Analysis Tool'],
  ['HCAT', 'Hot Carrier Analysis Tool'],
  ['OSSAT', 'Off State Stress Analysis Tool'],
];

const standardLoop = [
  ['TCAD', 'Fresh device'],
  ['Compact model', 'Fresh SPICE model'],
  ['Circuit simulation', 'SPICE / STA'],
  ['PPA', 'At time zero'],
];

const relsymLoop = [
  ['TCAD + reliability model', 'Fresh and aged devices'],
  ['BAT · HCAT · OSSAT', 'Mechanism-specific aging models'],
  ['CARAT', 'Circuits under mission profiles'],
  ['PPAR', 'At time zero and end of life'],
];

const earlyDecisions = [
  ['Rank options before wafers', 'Identify options that win on fresh PPA but lose after aging.'],
  ['Spend first silicon wisely', 'Prioritize splits and test structures for options that hold up.'],
  ['Set targets early', 'Derive Vdd / Vt choices and guardbands from mission profiles.'],
  ['Focus reliability testing', 'See which aging mechanisms dominate each circuit before testing.'],
];

const summaryRows = [
  ['Reliability', 'Known after silicon and qualification', 'Projected for each technology option before silicon'],
  ['Device ↔ circuit', 'Separate device and circuit aging assumptions', 'One physics chain: TCAD → BAT / HCAT / OSSAT → CARAT'],
  ['Margin', 'Blanket guardband', 'Targeted by option, block, path and mission profile'],
  ['Decision', 'PPA', 'PPAR'],
];

function ProblemSection() {
  return (
    <SectionFrame
      className="dtco-problem"
      id="s25"
      intro="Today’s Design Technology Co-Optimization (DTCO) optimizes Power, Performance and Area (PPA), and reliability is only checked once silicon exists. RELSYM brings reliability into the loop from the start, so teams optimize for Power, Performance, Area and Reliability (PPAR) instead of PPA plus a guardband."
      lead="DTCO still optimizes power, performance and area first—then accounts for reliability after silicon."
      title="Problem: Co-Optimization Is Still PPA-First"
    >
      <div className="dtco-problem-overview">
        <div className="dtco-dimensions" aria-label="PPA and reliability design dimensions">
          {pparDimensions.map(([letter, name, detail, direction]) => (
            <article className={`dtco-dimension${letter === 'R' ? ' is-reliability' : ''}`} key={name}>
              <span className="dtco-dimension-mark" aria-hidden="true">{letter}</span>
              <div>
                <h3>{name}</h3>
                <p>{detail}</p>
                <strong>{direction}</strong>
              </div>
            </article>
          ))}
        </div>
        <aside className="dtco-market-panel" aria-labelledby="dtco-market-title">
          <h3 id="dtco-market-title">What’s changing</h3>
          {marketDrivers.map(([title, detail], index) => (
            <article key={title}>
              <span aria-hidden="true">0{index + 1}</span>
              <div><h4>{title}</h4><p>{detail}</p></div>
            </article>
          ))}
        </aside>
      </div>

      <div className="dtco-consequence-flow" aria-label="Traditional PPA-first approach and its consequences">
        <article className="dtco-consequence is-traditional">
          <span>Traditional approach</span>
          <p>Optimize for PPA; manage reliability later with guardbands.</p>
        </article>
        <span className="dtco-flow-arrow" aria-hidden="true">→</span>
        <article className="dtco-consequence is-penalty">
          <span>Penalty</span>
          <p>Performance, power and area are lost to blanket margins.</p>
        </article>
        <article className="dtco-consequence is-risk">
          <span>Risk</span>
          <p>Residual aging risk can surface as field failures and returns.</p>
        </article>
      </div>
      <p className="dtco-callout">
        <strong>Goal</strong>
        Bring reliability into DTCO before silicon: optimize Power, Performance, Area and Reliability (PPAR), not PPA plus a guardband.
      </p>
    </SectionFrame>
  );
}

function PreSiliconSection() {
  return (
    <SectionFrame
      className="dtco-presilicon"
      id="s26"
      intro="Every stage locks in more decisions, and fixing them becomes more expensive. Today, aging is understood only at silicon and qualification. With RELSYM, it is understood from technology pathfinding, when change is still cheap."
      lead="The later aging is understood, the more expensive every corrective action becomes."
      title="Why Reliability Must Move Pre-Silicon"
    >
      <div className="dtco-timeline-status" aria-hidden="true">
        <span>With RELSYM: aging-aware from here</span>
        <span>Today: aging known here</span>
      </div>
      <ol className="dtco-stage-flow">
        {developmentStages.map((stage, index) => (
          <li className={`dtco-stage${stage.tone ? ` is-${stage.tone}` : ''}`} key={stage.name}>
            <div className="dtco-stage-top">
              <span className="dtco-stage-number">0{index + 1}</span>
              {stage.status ? (
                <span className={`dtco-stage-status is-${stage.tone}`}>{stage.status}</span>
              ) : null}
            </div>
            <h3>{stage.name}</h3>
            <p className="dtco-stage-input">{stage.inputs}</p>
            <div className="dtco-stage-decision">
              <span>Decisions made</span>
              <p>{stage.decisions}</p>
            </div>
            <p className="dtco-change-cost"><span>Cost of change</span><strong>{stage.cost}</strong></p>
          </li>
        ))}
      </ol>
      <div className="dtco-signal-grid">
        <article>
          <span className="dtco-signal-icon" aria-hidden="true">↻</span>
          <div><h3>Activity history matters</h3><p>Toggle and static sequences, stress and recovery can age devices differently—even at similar average duty cycles.</p></div>
        </article>
        <article>
          <span className="dtco-signal-icon" aria-hidden="true">↯</span>
          <div><h3>DVFS changes the stress</h3><p>Turbo and throttle voltage and temperature profiles cannot be represented by one fixed operating point.</p></div>
        </article>
      </div>
      <p className="dtco-callout is-question">
        <strong>Core question</strong>
        How can we predict the aging-aware PPA of a technology option before wafers exist?
      </p>
    </SectionFrame>
  );
}

function CircuitAgingSection() {
  return (
    <SectionFrame
      className="dtco-aging"
      id="s27"
      intro="One physics chain connects device-level degradation directly to circuit-level aging: from TCAD device aging, through Bias Temperature Instability (BTI) Analysis Tool (BAT), Hot Carrier Analysis Tool (HCAT) and Off-State Stress Analysis Tool (OSSAT) aging models, into Circuit Aging Reliability Analysis Tool (CARAT) circuit simulation, giving aging-aware PPAR for each technology option. After silicon, the same tools analyze measured data, so results stay in one framework."
      lead="Carry calibrated device-aging physics through circuit simulation to compare technology options before silicon."
      title="From TCAD Aging to Circuit Aging"
    >
      <ol className="dtco-flow-headings" aria-label="Four stages from device physics to co-optimization">
        {['TCAD + Mahapatra Reliability Model', 'Aging models', 'Circuit simulations', 'Co-optimize'].map((step, index) => (
          <li key={step}><span>0{index + 1}</span><strong>{step}</strong></li>
        ))}
      </ol>
      <div className="dtco-aging-flow">
        <section className="dtco-aging-column is-device" aria-labelledby="dtco-device-heading">
          <h3 id="dtco-device-heading">Device aging physics</h3>
          {agingMechanisms.map(([name, detail]) => <article key={name}><strong>{name}</strong><span>{detail}</span></article>)}
        </section>
        <section className="dtco-aging-column is-tools" aria-labelledby="dtco-tools-heading">
          <h3 id="dtco-tools-heading">Mechanism models</h3>
          {agingTools.map(([name, detail]) => <article key={name}><strong>{name}</strong><span>{detail}</span></article>)}
        </section>
        <section className="dtco-aging-column is-circuit" aria-labelledby="dtco-carat-heading">
          <span className="dtco-circuit-mark" aria-hidden="true">▦</span>
          <h3 id="dtco-carat-heading">CARAT</h3>
          <p>Circuit Aging Reliability Analysis Tool</p>
          <ul>
            <li>SRAM, PLL, SerDes, library cells and critical paths</li>
            <li>Real mission profiles, stress / recovery and DVFS</li>
          </ul>
        </section>
        <section className="dtco-aging-column is-output" aria-labelledby="dtco-ppar-heading">
          <span className="dtco-output-kicker">Technology decisions</span>
          <h3 id="dtco-ppar-heading">PPAR</h3>
          <ul>
            <li>Aged delay, power and margin</li>
            <li>Compare each technology option</li>
            <li>Inform Vdd / Vt, guardbands and DFR plans</li>
          </ul>
        </section>
      </div>
      <p className="dtco-after-silicon">
        <strong>After silicon</strong>
        The same BAT, HCAT and OSSAT tools analyze measured data—keeping pre- and post-silicon results in one framework.
      </p>
      <p className="dtco-callout">
        <strong>One universal physics framework</strong>
        BTI, Hot Carrier and off-state device aging are carried into every CARAT circuit simulation.
      </p>
    </SectionFrame>
  );
}

function LoopRow({ title, steps, tone }) {
  return (
    <div className={`dtco-loop-row is-${tone}`}>
      <div className="dtco-loop-label">{title}</div>
      <ol className="dtco-loop-steps">
        {steps.map(([name, detail], index) => (
          <li key={name}>
            <span>{name}</span>
            <p>{detail}</p>
            {index < steps.length - 1 ? <span className="dtco-loop-arrow" aria-hidden="true">→</span> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

function PparSection() {
  return (
    <SectionFrame
      className="dtco-ppar"
      id="s28"
      intro="The option that looks best at time zero is not always the one that holds up after aging. Ranking options by PPAR before the first wafer means silicon is spent only on choices that still meet targets at End-of-Life."
      lead="Extend the same pre-silicon DTCO loop with reliability—before the first wafer."
      title="From PPA to PPAR — Before Silicon"
    >
      <div className="dtco-loop-comparison" aria-label="Comparison of standard DTCO and the RELSYM PPAR flow">
        <LoopRow title="Standard DTCO" steps={standardLoop} tone="standard" />
        <LoopRow title="With RELSYM" steps={relsymLoop} tone="relsym" />
      </div>
      <div className="dtco-decision-layout">
        <figure className="dtco-ranking-chart">
          <figcaption>
            <strong>Why it matters</strong>
            <span>Illustrative circuit-performance ranking</span>
          </figcaption>
          <div className="dtco-chart-groups" role="img" aria-label="Option A leads at time zero, while Option B leads at end of life under the mission profile. Conceptual comparison only; no measured values.">
            <div className="dtco-chart-group">
              <h3>Time zero <span>PPA view</span></h3>
              <div className="dtco-bars">
                <div className="dtco-bar-option is-a"><span>Option A</span><i style={{ height: '82%' }} /></div>
                <div className="dtco-bar-option is-b"><span>Option B</span><i style={{ height: '64%' }} /></div>
              </div>
            </div>
            <div className="dtco-chart-group">
              <h3>End of life <span>Mission profile</span></h3>
              <div className="dtco-bars">
                <div className="dtco-bar-option is-a"><span>Option A</span><i style={{ height: '48%' }} /></div>
                <div className="dtco-bar-option is-b"><span>Option B</span><i style={{ height: '72%' }} /></div>
              </div>
            </div>
          </div>
          <p className="dtco-chart-takeaway">PPA favors Option A <span aria-hidden="true">→</span> PPAR favors Option B</p>
          <small>Conceptual comparison only—not measured data.</small>
        </figure>
        <aside className="dtco-early-decisions" aria-labelledby="dtco-early-heading">
          <h3 id="dtco-early-heading">How PPAR guides early silicon optimization</h3>
          <ol>
            {earlyDecisions.map(([title, detail], index) => (
              <li key={title}>
                <span>{index + 1}</span>
                <div><strong>{title}</strong><p>{detail}</p></div>
              </li>
            ))}
          </ol>
        </aside>
      </div>
      <p className="dtco-callout">
        <strong>Result</strong>
        Build first silicon around options that still meet performance targets after aging—supporting fewer wafer turns and earlier confidence.
      </p>
    </SectionFrame>
  );
}

function SummarySection() {
  return (
    <SectionFrame
      className="dtco-summary"
      id="s30"
      intro="With RELSYM, reliability becomes a design-technology variable decided on day one, not a guardband added after silicon."
      lead="Make reliability a design-technology variable—not a post-silicon guardband."
      title="Summary"
    >
      <div className="dtco-summary-table" role="table" aria-label="Shift from conventional PPA-first design to pre-silicon PPAR">
        <div className="dtco-summary-header" role="row">
          <span role="columnheader">Dimension</span>
          <span role="columnheader">Today</span>
          <span aria-hidden="true" />
          <span role="columnheader">With pre-silicon PPAR</span>
        </div>
        {summaryRows.map(([dimension, from, to]) => (
          <div className="dtco-summary-row" role="row" key={dimension}>
            <strong role="rowheader">{dimension}</strong>
            <span role="cell">{from}</span>
            <span className="dtco-summary-arrow" aria-hidden="true">→</span>
            <span role="cell">{to}</span>
          </div>
        ))}
      </div>
      <div className="dtco-summary-benefits">
        <span>More realistic aging prediction</span>
        <span>Better PPAR decisions before silicon</span>
        <span>Lower field-reliability risk</span>
      </div>
      <p className="dtco-summary-close">PPA guarantees day one. PPAR considers lifetime—and makes the decision on day one.</p>
    </SectionFrame>
  );
}

function DtcoStartSection() {
  const steps = [
    ['Select', 'Choose one open technology decision—two device or process options, a Vdd target or a Vt mix—and a few representative circuits such as SRAM, a ring oscillator or a critical path.'],
    ['Calibrate', 'Use TCAD and any short-loop or early transistor data with the Mahapatra Reliability Model to set up BAT, HCAT and OSSAT aging models for each option.'],
    ['Benchmark', 'Run the circuits in CARAT under target mission profiles and compare PPA at time zero and at End-of-Life against today’s PPA-only ranking and guardbands.'],
    ['Integrate', 'Define the handoff into the DTCO loop: option ranking, Vdd / Vt targets, library guardbands and which first-silicon splits to run.'],
  ];

  return (
    <SectionFrame
      className="fab-start"
      description="Use TCAD and early device data the team already owns."
      id="s29"
      intro="Choose one open technology decision and representative circuits, then test with existing data whether aging changes the answer before first silicon."
      lead="Benchmark RELSYM on one open technology decision, before silicon."
      title="A Practical Way to Start"
    >
      <ol className="fab-start-steps">
        {steps.map(([title, detail], index) => (
          <li key={title}>
            <span className="fab-start-number">0{index + 1}</span>
            <div>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="fab-success-criterion">
        <span>Success criterion</span>
        Show whether aging changes the ranking or targets of technology options before the first wafer, using data the team already owns.
      </p>
    </SectionFrame>
  );
}

const sections = {
  s25: ProblemSection,
  s26: PreSiliconSection,
  s27: CircuitAgingSection,
  s28: PparSection,
  s29: DtcoStartSection,
  s30: SummarySection,
};

export default function DtcoSections({ id }) {
  const Section = sections[id];
  return Section ? <Section /> : null;
}
