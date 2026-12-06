import ReliabilityIcon from '@/components/ReliabilityIcon';

function SectionFrame({ id, title, intro, lead, description, children, className = '' }) {
  return (
    <section className={`web-section fab-workflow-section ${className}`} id={id} aria-labelledby={`${id}-title`}>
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

function ReliabilityBottleneckSection() {
  const challenges = [
    ['layers', 'More complex degradation', 'Multiple physical mechanisms overlap; measured shifts can hide the true root cause.'],
    ['clock', 'Slower learning cycles', 'Long stress tests and repeated process splits make reliability feedback expensive and time-consuming.'],
    ['alert', 'Higher business risk', 'Over-conservative margins waste PPA; under-estimation increases qualification and field-failure risk.'],
  ];

  return (
    <SectionFrame
      className="fab-reliability-bottleneck"
      description="Advanced nodes, higher power density and more aggressive operating profiles make traditional guardbanding increasingly costly."
      id="s7"
      intro="At advanced nodes, reliability qualification is slowing down process development. Overlapping degradation mechanisms and long stress campaigns make it hard for fabs to learn quickly and to know which process step caused a shift."
      lead="Reliability is becoming a process-development bottleneck"
      title="Development Bottleneck for Fab Reliability"
    >
      <div className="fab-bottleneck-cards">
        {challenges.map(([icon, title, detail]) => (
          <article key={title}>
            <div className="fab-bottleneck-heading">
              <span className="fab-bottleneck-icon"><ReliabilityIcon name={icon} /></span>
              <h3>{title}</h3>
            </div>
            <p>{detail}</p>
          </article>
        ))}
      </div>
      <div className="fab-bottleneck-question">
        <span className="fab-bottleneck-icon"><ReliabilityIcon name="search" /></span>
        <div>
          <strong>The core fab question</strong>
          <p>How do we learn faster from reliability data, and connect observed degradation back to the process decisions that caused it?</p>
        </div>
      </div>
    </SectionFrame>
  );
}

const platformTools = [
  ['MCAT', 'MOS Capacitor Analysis Tool'],
  ['BAT', 'BTI Analysis Tool'],
  ['HCAT', 'Hot Carrier Analysis Tool'],
  ['OSSAT', 'Off State Stress Analysis Tool'],
];

const platformPillars = [
  {
    number: '01',
    title: 'Inputs',
    items: ['Reliability test data', 'Process splits', 'Device and MOSCAP structures'],
    tone: 'input',
  },
  {
    number: '02',
    title: 'Core capabilities',
    items: [
      'Physics-based degradation models',
      'Stress and measurement-delay correction',
      'Separation of overlapping mechanisms',
      'Short-time, high-stress lifetime extrapolation',
      'Physics-guided process correlation',
      'ML-assisted process-skew selection',
    ],
    tone: 'capability',
  },
  {
    number: '03',
    title: 'Outputs fabs can use',
    items: [
      'EOL, voltage and temperature acceleration factors',
      'Root-cause hypotheses tied to process changes',
      'Faster screening of process options',
      'Higher test coverage with fewer points',
      'Earlier warning of excursions',
    ],
    tone: 'output',
  },
  {
    number: '04',
    title: 'Fab ecosystem',
    items: ['Reliability lab', 'Process integration', 'Modeling and PDK', 'Existing TCAD and EDA flows'],
    tone: 'ecosystem',
  },
];

const pathfindingSteps = [
  ['Short-loop data', 'Use MOSCAP or early transistor measurements.'],
  ['Physics decomposition', 'Estimate underlying trap-generation and trapping components.'],
  ['Lifetime projection', 'Project accelerated-stress results to use conditions.'],
  ['Process screen', 'Carry forward the most promising process options.'],
];

const analysisSteps = [
  'Correct measurement-delay artifacts',
  'Separate physical sub-mechanisms',
  'Estimate EOL, voltage and temperature dependence',
  'Correlate signatures with process changes',
];

const productionSteps = [
  ['Scribe-line / monitor data', 'Short-time, high-bias reliability measurement'],
  ['Calibrated RELSYM model', 'Reference parameters carried forward from development'],
  ['Physics-based extrapolation', 'Correct delay and separate mechanism contributions'],
  ['Fab action', 'Flag true excursions and identify likely process drift'],
];

function PlatformSection() {
  return (
    <SectionFrame
      className="fab-platform"
      description="Physics-based models turn reliability data a fab already measures into process intelligence."
      id="s9"
      intro="Using the reliability data a fab already measures, RELSYM’s four analysis tools return lifetime figures, root-cause hypotheses and earlier excursion warnings. The platform plugs into existing lab, integration and Process Design Kit (PDK) flows rather than replacing them."
      lead="One engine across pathfinding, development and production monitoring."
      title="RELSYM Platform for Fab Reliability"
    >
      <ul className="fab-platform-tools" aria-label="RELSYM fab analysis tools">
        {platformTools.map(([name, fullName]) => (
          <li key={name}>
            <strong>{name}</strong>
            <span>{fullName}</span>
          </li>
        ))}
      </ul>

      <ol className="fab-platform-flow">
        {platformPillars.map((pillar) => (
          <li className={`fab-platform-pillar is-${pillar.tone}`} key={pillar.number}>
            <div className="fab-platform-pillar-heading">
              <span>{pillar.number}</span>
              <h3>{pillar.title}</h3>
            </div>
            <ul>
              {pillar.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </li>
        ))}
      </ol>
      <p className="fab-platform-principle">
        <strong>Deployment principle</strong>
        Start with existing data and measurement flows. Add RELSYM where it enables a faster or more accurate decision.
      </p>
    </SectionFrame>
  );
}

function PathfindingSection() {
  return (
    <SectionFrame
      className="fab-pathfinding"
      id="s10"
      intro="Fabs can rule out weak process options from short-loop MOSCAP data, before costly transistor development begins. Only the most promising candidates move forward."
      lead="Pathfinding: identify reliability risk before investing in full transistor development."
      title="Use Case 1: Screen Process Options Earlier"
    >
      <div className="fab-pathfinding-layout">
        <article className="fab-traditional-path">
          <span className="fab-panel-label">Traditional path</span>
          <p>Many process splits</p>
          <span className="fab-path-arrow" aria-hidden="true">↓</span>
          <p>Long stress campaigns</p>
          <span className="fab-path-arrow" aria-hidden="true">↓</span>
          <p>Empirical projection</p>
          <span className="fab-path-arrow" aria-hidden="true">↓</span>
          <strong>Late discovery of reliability risk</strong>
        </article>
        <div className="fab-pathfinding-enabled">
          <div className="fab-workflow-subheading">
            <span className="fab-status-mark" aria-hidden="true">✓</span>
            <h3>RELSYM-enabled path</h3>
          </div>
          <ol className="fab-step-flow">
            {pathfindingSteps.map(([title, detail], index) => (
              <li key={title}>
                <span className="fab-step-index">0{index + 1}</span>
                <h4>{title}</h4>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <p className="fab-value-strip">
        <strong>Potential value</strong>
        Fewer transistor wafers, earlier process learning and less risk of carrying weak reliability into development.
      </p>
    </SectionFrame>
  );
}

function ProcessLearningSection() {
  return (
    <SectionFrame
      className="fab-process-learning"
      id="s11"
      intro="RELSYM untangles sparse, delayed measurements into the separate physical mechanisms behind them. Fab engineers get trustworthy PDK aging parameters and a clear link back to process changes."
      lead="Technology development: move beyond pass/fail toward mechanism-level understanding."
      title="Use Case 2: Data to Process Learning"
    >
      <div className="fab-learning-flow">
        <article className="fab-learning-panel is-reality">
          <div className="fab-workflow-subheading">
            <span className="fab-status-mark" aria-hidden="true">!</span>
            <h3>Measurement reality</h3>
          </div>
          <ul>
            <li>Volume reliability measurements are often sparse, serial and delayed.</li>
            <li>Multiple mechanisms can contribute to the same observed parameter shift.</li>
          </ul>
        </article>
        <article className="fab-learning-panel is-analysis">
          <div className="fab-workflow-subheading">
            <span className="fab-status-mark" aria-hidden="true">02</span>
            <h3>RELSYM analysis</h3>
          </div>
          <ol>
            {analysisSteps.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </article>
        <article className="fab-learning-panel is-output">
          <div className="fab-workflow-subheading">
            <span className="fab-status-mark" aria-hidden="true">✓</span>
            <h3>Engineering output</h3>
          </div>
          <ul>
            <li>More reliable PDK aging parameters</li>
            <li>Clearer process-split comparison</li>
            <li>Faster root-cause learning</li>
            <li>Less rework and fewer repeated wafers</li>
          </ul>
        </article>
      </div>
      <p className="fab-distinction">
        <strong>Key distinction</strong>
        The objective is not just a better fit to data—it is a model that preserves the underlying degradation physics.
      </p>
    </SectionFrame>
  );
}

function ProductionMonitoringSection() {
  const impacts = [
    ['Higher test throughput', 'Extract more information from fewer measurement points.'],
    ['Fewer false excursion flags', 'Avoid unnecessary line interruptions from empirical over- or under-estimation.'],
    ['Faster root cause', 'Use mechanism signatures to narrow down which process steps changed.'],
  ];

  return (
    <SectionFrame
      className="fab-production"
      description="Use a calibrated physics model to interpret fast, sparse line-monitor data."
      id="s12"
      intro="On the production line, RELSYM turns quick scribe-line measurements into clear decisions: which flags are real excursions, and which process step has probably drifted. That means fewer false alarms and less downtime."
      lead="Make production reliability monitoring more actionable."
      title="Use Case 3: Actionable Production Monitoring"
    >
      <ol className="fab-production-flow">
        {productionSteps.map(([title, detail], index) => (
          <li className={index === 2 ? 'is-analysis' : index === 3 ? 'is-action' : ''} key={title}>
            <span className="fab-step-index">0{index + 1}</span>
            <h3>{title}</h3>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
      <div className="fab-impact">
        <h3>Business impact</h3>
        <div className="fab-impact-grid">
          {impacts.map(([title, detail], index) => (
            <article key={title}>
              <span>0{index + 1}</span>
              <h4>{title}</h4>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}

function StartSection() {
  const steps = [
    ['Select', 'Choose one mechanism, technology or dataset where today’s flow is slow, ambiguous or over-conservative.'],
    ['Calibrate', 'Use existing reliability data to calibrate RELSYM’s physics parameters.'],
    ['Benchmark', 'Compare fit quality, extrapolation and root-cause insight with the current method.'],
    ['Operationalize', 'Define the handoff into pathfinding, development or production monitoring.'],
  ];

  return (
    <SectionFrame
      className="fab-start"
      id="s13"
      intro="The fab starts small and measures the results: it picks one reliability problem, calibrates RELSYM on data it already owns, and benchmarks it side by side with its current method."
      lead="Begin with one high-value reliability problem."
      title="A Practical Way to Start"
      description="Benchmark RELSYM against the fab’s existing methodology, using data the team already owns."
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
        Demonstrate a measurable improvement in engineering insight, prediction confidence or cycle time.
      </p>
    </SectionFrame>
  );
}

function SummarySection() {
  const lifecycle = [
    ['Pathfinding', 'Screen process options earlier', '01'],
    ['Development', 'Separate mechanisms and strengthen lifetime and PDK estimates', '02'],
    ['Production monitoring', 'Interpret sparse monitor data and accelerate root cause', '03'],
  ];

  return (
    <SectionFrame
      className="fab-summary"
      id="s14"
      intro="RELSYM turns reliability testing from a qualification gate into a continuous source of process learning, from pathfinding through to production."
      lead="A reliability intelligence layer for fabs."
      title="From Reliability Data to Fab Decisions"
      description="Physics-based reliability modeling turns testing from a qualification checkpoint into a faster process-learning system."
    >
      <div className="fab-summary-lifecycle">
        {lifecycle.map(([stage, outcome, number]) => (
          <article key={stage}>
            <span>{number}</span>
            <div>
              <h3>{stage}</h3>
              <p>{outcome}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="fab-summary-outcome">
        <span>Faster learning cycles</span>
        <b aria-hidden="true">·</b>
        <span>Better reliability decisions</span>
        <b aria-hidden="true">·</b>
        <span>Less cost from overdesign and rework</span>
      </p>
    </SectionFrame>
  );
}

const SECTIONS = {
  s7: ReliabilityBottleneckSection,
  s9: PlatformSection,
  s10: PathfindingSection,
  s11: ProcessLearningSection,
  s12: ProductionMonitoringSection,
  s13: StartSection,
  s14: SummarySection,
};

export default function FabWorkflowSections({ id }) {
  const Section = SECTIONS[id];
  return Section ? <Section /> : null;
}
