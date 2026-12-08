import ReliabilityIcon from '@/components/ReliabilityIcon';

function SectionFrame({ id, title, intro, lead, description, children, className = '' }) {
  return (
    <section className={`web-section fabless-section ${className}`} id={id} aria-labelledby={`${id}-title`}>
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

function FablessNeeds() {
  const needs = [
    ['trend', 'Workload-aware aging', 'Predict aging from the product’s real mission profile rather than fixed or averaged conditions.'],
    ['atom', 'Device-to-circuit physics', 'Carry calibrated BTI, Hot Carrier and off-state degradation from transistor behavior into circuit impact.'],
    ['flow', 'Design-flow compatibility', 'Work with foundry PDK data, SPICE netlists, existing EDA flows and customer mission profiles.'],
    ['search', 'Targeted signoff insight', 'Identify which blocks, paths and operating profiles truly drive aging risk instead of applying blanket margins.'],
  ];

  return (
    <SectionFrame
      className="fabless-needs"
      id="s16"
      intro="Fabless design teams need aging analysis that reflects real workloads, rests on device physics and drops into the tools they already use. RELSYM delivers all three and shows where margin is actually needed."
      lead="Workload-aware, physics-based aging that fits existing design flows"
      title="What Fabless Design Teams Need"
    >
      <div className="fabless-needs-grid">
        {needs.map(([icon, title, detail]) => (
          <article key={title}>
            <div className="fabless-needs-heading">
              <span className="fabless-needs-icon"><ReliabilityIcon name={icon} /></span>
              <h3>{title}</h3>
            </div>
            <p>{detail}</p>
          </article>
        ))}
      </div>
      <p className="fabless-needs-note">
        RELSYM is designed to add reliability intelligence to existing design flows, not replace the customer’s EDA stack.
      </p>
    </SectionFrame>
  );
}

function FablessSummary() {
  const stages = [
    ['atom', 'Model', 'Calibrated device-aging physics'],
    ['trend', 'Analyze', 'Mission-profile-aware circuit aging'],
    ['tools', 'Act', 'Target guardband, ECO and DFR where risk is highest'],
  ];

  return (
    <SectionFrame
      className="fabless-summary"
      id="s24"
      intro="By combining device-aging models with actual activity, voltage and temperature histories, RELSYM turns blanket assumptions into targeted design decisions."
      lead="Reliability analysis that follows the way the chip actually operates"
      title="Summary"
    >
      <div className="fabless-summary-callout">
        <span className="fabless-needs-icon"><ReliabilityIcon name="trend" /></span>
        <strong>Physics-based aging + real activity history can turn reliability from a blanket design margin into a targeted engineering decision.</strong>
      </div>
      <div className="fabless-summary-flow">
        {stages.map(([icon, title, detail], index) => (
          <article className={index === 2 ? 'is-action' : ''} key={title}>
            <span className="fabless-summary-icon"><ReliabilityIcon name={icon} /></span>
            <h3>{title}</h3>
            <p>{detail}</p>
          </article>
        ))}
      </div>
      <p className="fabless-summary-outcome">
        More realistic aging prediction <span aria-hidden="true">•</span> Better PPA decisions <span aria-hidden="true">•</span> Lower field-reliability risk
      </p>
    </SectionFrame>
  );
}

const platformTools = [
  ['CARAT', 'Circuit aging simulation'],
  ['Device models', 'BTI + hot carrier + off-state aging'],
  ['Custom Mixed Signal', 'SRAM, PLL, SerDes and analog / mixed-signal'],
  ['Digital', 'Functional timing and critical paths'],
];

const platformStages = [
  {
    number: '01',
    title: 'Design inputs',
    tone: 'input',
    items: ['Foundry PDK and aging data', 'SPICE and gate-level netlists', 'Mission profiles and stress vectors'],
  },
  {
    number: '02',
    title: 'Core capabilities',
    tone: 'capability',
    items: [
      'Physics-based aging playback',
      'Mission-profile history, stress and recovery, DVFS',
      'Multiple aged device parameters',
    ],
  },
  {
    number: '03',
    title: 'Design outputs',
    tone: 'output',
    items: [
      'Aged circuit performance',
      'Pin-to-pin delay degradation',
      'Mission-profile sensitivity',
      'Targeted guardband insight',
      'DFR and aging-sensor strategy',
    ],
  },
  {
    number: '04',
    title: 'Design ecosystem',
    tone: 'ecosystem',
    items: ['Foundry PDK', 'SPICE and custom design', 'STA and digital timing', 'DFR and aging sensors'],
  },
];

const valueStages = [
  {
    name: 'Custom MS simulation',
    today: 'Empirical aging models',
    relsym: 'Physics-based models driven by real mission profiles',
  },
  {
    name: 'Library characterization',
    today: 'Blanket End-of-Life (EOL) models, if available',
    relsym: 'Functional-aware, physics-based aged library',
  },
  {
    name: 'Place and route',
    today: 'Nominal library',
    relsym: 'Functional aging-aware library',
  },
  {
    name: 'Timing signoff (STA)',
    today: 'STA followed by a blanket guardband',
    relsym: 'Post-STA aging on top paths, path reordering and functional-aware guardband',
  },
  {
    name: 'Aging sensors / DFR',
    today: 'Ring-oscillator sensors for every IP block',
    relsym: 'Ring oscillator for clock; reuse scan chains for logic / memory; CARAT golden reference',
  },
];

const missionSteps = [
  ['Actual waveforms', 'Use customer stress vectors with random toggle and static sequences.'],
  ['Stress + recovery', 'Track time history rather than only average activity.'],
  ['DVFS / thermal profile', 'Model turbo-throttle voltage and temperature changes over time.'],
  ['Circuit impact', 'Project aged delay and performance under the real mission profile.'],
];

const customAnalysis = [
  'Fresh circuit simulation',
  'Physics-based aging playback',
  'Degrade device-model parameters',
  'Aged circuit simulation',
];

const timingSteps = [
  ['Large APR block', 'Synthesis / gate-level netlist plus test-bench activity'],
  ['Critical paths / blocks', 'Use STA and extracted waveforms to choose analysis scope'],
  ['CARAT / functional aging', 'Convert selected logic to circuit-level aging using real activity history'],
  ['Design action', 'Back-annotate aged delay; guide ECO and margin decisions'],
];

function MarginProblem() {
  const problems = [
    ['Activity history matters', 'Toggle / static sequences, stress and recovery can age devices differently—even when average duty cycles look similar.'],
    ['DVFS changes the stress', 'Turbo and throttle voltage and temperature profiles cannot be represented well by one fixed operating point.'],
    ['Guardbands become expensive', 'Over-conservative margins waste performance, power and area; under-estimation increases field-reliability risk.'],
  ];

  return (
    <SectionFrame
      className="fabless-margin-problem"
      description="Advanced nodes, higher operating stress and dynamic workloads make blanket aging assumptions increasingly costly."
      id="s15"
      intro="Real chips do not run at one fixed duty cycle. They toggle, rest, boost and throttle. A single blanket aging margin ignores all of that, so fabless teams either give away Power, Performance and Area (PPA) or carry hidden field risk."
      lead="Conventional aging margins are increasingly disconnected from real workloads."
      title="The Problem with Blanket Aging Margins"
    >
      <div className="fabless-problem-grid">
        {problems.map(([title, detail], index) => (
          <article key={title}>
            <span className="fabless-mark is-warning" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="fabless-design-question">
        <span className="fabless-mark" aria-hidden="true">?</span>
        <div>
          <span>The core design question</span>
          <p>How do we predict circuit aging under the product’s real mission profile—its activity history, stress / recovery and DVFS—and apply margin only where needed?</p>
        </div>
      </div>
    </SectionFrame>
  );
}

function DesignPlatform() {
  return (
    <SectionFrame
      className="fabless-platform"
      description="CARAT connects physics-based device aging to workload-aware circuit performance."
      id="s17"
      intro="Circuit Aging Reliability Analysis Tool (CARAT) takes the customer’s PDK data, netlists and mission profiles and replays physics-based device aging through the circuits. The outputs are aged delay, sensitivity to workload and targeted guardband guidance, all within the existing flow."
      lead="Designed to fit the existing fabless design workflow."
      title="RELSYM Platform for Design Reliability"
    >
      <ul className="fabless-tool-list" aria-label="RELSYM design reliability tools and flows">
        {platformTools.map(([name, detail]) => (
          <li key={name}>
            <strong>{name}</strong>
            <span>{detail}</span>
          </li>
        ))}
      </ul>
      <ol className="fabless-platform-flow">
        {platformStages.map((stage) => (
          <li className={`fabless-platform-stage is-${stage.tone}`} key={stage.number}>
            <div className="fabless-stage-title">
              <span>{stage.number}</span>
              <h3>{stage.title}</h3>
            </div>
            <ul>{stage.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </li>
        ))}
      </ol>
      <p className="fabless-deployment">
        <strong>Deployment principle</strong>
        Start with one block and existing design data; add RELSYM where workload-aware aging improves prediction or margin decisions.
      </p>
    </SectionFrame>
  );
}

function SignoffFlow() {
  const stages = [
    ['Model', 'Foundation', 'Calibrate device-aging models from foundry or measured reliability data and PDK inputs.', 'Physics-based aging foundation'],
    ['Circuit', 'Analysis', 'Apply real stress vectors, toggle / static history and DVFS to Custom MS and selected digital circuits.', 'Workload-aware aging prediction'],
    ['Design', 'Signoff', 'Focus analysis on high-value blocks and paths; guide margin, Engineering Change Order (ECO) and DFR decisions.', 'More targeted reliability margin'],
  ];

  return (
    <SectionFrame
      className="fabless-signoff"
      id="s18"
      intro="Calibrate once at the device level, then reuse the same physics from circuit analysis through design signoff. Margins become a targeted decision instead of a blanket assumption."
      lead="One physics engine. Three stages: foundation, circuit analysis and signoff."
      title="From PDK Data to Design Signoff"
    >
      <ol className="fabless-signoff-flow">
        {stages.map(([title, phase, detail, outcome], index) => (
          <li key={title}>
            <div className="fabless-signoff-heading">
              <span>{index + 1}</span>
              <h3>{title}<i aria-hidden="true"> / </i><em>{phase}</em></h3>
            </div>
            <div className="fabless-signoff-symbol" aria-hidden="true">{['01', '02', '03'][index]}</div>
            <p>{detail}</p>
            <strong>{outcome}</strong>
          </li>
        ))}
      </ol>
    </SectionFrame>
  );
}

function ValueProposition() {
  const modelDifferences = [
    ['Stress history', 'Effective duty cycle / fixed operating assumption', 'Real mission-profile history + stress / recovery'],
    ['Operating profile (DVFS)', 'Fixed or averaged conditions', 'Explicit turbo / throttle voltage and thermal profile'],
    ['Lifetime projection', 'Compact / empirical aging abstraction', 'Physics-based degradation in circuit simulation'],
  ];

  return (
    <SectionFrame
      className="fabless-value"
      id="s19"
      intro="RELSYM changes what gets modeled—real stress history, DVFS and physics-based degradation—and where it matters in the design flow, from library characterization to timing signoff and aging sensors. Margin moves from blanket to targeted."
      lead="Why physics- and history-aware aging changes the design workflow."
      title="RELSYM Platform Value Proposition"
    >
      <div className="fabless-applies">
        <strong>Applies to</strong>
        <ul>
          {['Custom MS', 'Library characterization', 'Post-STA path', 'Sensors', 'Debug', 'DTCO', 'DFR'].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <section className="fabless-value-block" aria-labelledby="fabless-model-differences">
        <div className="fabless-block-heading">
          <span>01</span>
          <h3 id="fabless-model-differences">What RELSYM models differently</h3>
        </div>
        <div className="fabless-difference-grid">
          {modelDifferences.map(([topic, today, relsym]) => (
            <article key={topic}>
              <h4>{topic}</h4>
              <p className="fabless-today"><span>Today</span>{today}</p>
              <p className="fabless-with-relsym"><span>With RELSYM</span>{relsym}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="fabless-value-block" aria-labelledby="fabless-flow-changes">
        <div className="fabless-block-heading">
          <span>02</span>
          <h3 id="fabless-flow-changes">Where it changes the design flow</h3>
        </div>
        <div className="fabless-design-flow">
          {valueStages.map((stage, index) => (
            <article key={stage.name}>
              <div className="fabless-flow-stage">
                <span>0{index + 1}</span>
                <h4>{stage.name}</h4>
              </div>
              <p className="fabless-today"><span>Today</span>{stage.today}</p>
              <p className="fabless-with-relsym"><span>With RELSYM</span>{stage.relsym}</p>
            </article>
          ))}
        </div>
      </section>

      <p className="fabless-value-outcome">
        Margin moves from blanket and library-wide assumptions to targeted decisions by block, path and mission profile—on existing SPICE, STA, PDK and EDA flows.
      </p>
    </SectionFrame>
  );
}

function MissionProfileUseCase() {
  return (
    <SectionFrame
      className="fabless-mission"
      id="s20"
      description="How CARAT turns customer stress vectors into aged circuit performance."
      intro="CARAT models the actual workload over time—toggle patterns, recovery periods, turbo and throttle—not an averaged duty cycle. It shows where margins are too generous and where real usage hides aging risk."
      lead="Model the mission profile, not just an average duty cycle."
      title="Use Case 1: Mission-Profile Aging"
    >
      <div className="fabless-mission-layout">
        <article className="fabless-shortcut">
          <div className="fabless-workflow-heading">
            <span className="fabless-mark is-warning" aria-hidden="true">×</span>
            <h3>Conventional shortcut</h3>
          </div>
          <p>Reduce complex activity to an effective duty cycle or a blanket DC / AC end-of-life assumption.</p>
        </article>
        <div className="fabless-mission-enabled">
          <div className="fabless-workflow-heading">
            <span className="fabless-mark is-success" aria-hidden="true">✓</span>
            <h3>RELSYM-enabled analysis</h3>
          </div>
          <ol>
            {missionSteps.map(([title, detail], index) => (
              <li key={title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h4>{title}</h4>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <p className="fabless-value-strip">
        <strong>Potential value</strong>
        Identify where blanket margins are too conservative—and where real workload history creates hidden aging risk.
      </p>
    </SectionFrame>
  );
}

function CustomMsUseCase() {
  const inputs = [
    'SPICE netlist',
    'Foundry or calibrated device-aging data',
    'Sense vectors',
    'Stress vectors for the target block',
  ];
  const outputs = [
    'Pin-to-pin delay / performance aging',
    'Sensitivity to workload and operating profile',
    'Block-level reliability margin',
    'Design-for-reliability insight',
  ];

  return (
    <SectionFrame
      className="fabless-custom-ms"
      id="s21"
      description="Analyze custom circuits using their real netlists, device models and operating profiles."
      intro="For high-value custom blocks such as SRAM, PLLs and SerDes, CARAT simulates aging on the real netlist under real stress. Fabless teams get block-level margins they can defend."
      lead="Predict aging in high-value Custom MS blocks."
      title="Use Case 2: Custom MS Blocks"
    >
      <div className="fabless-three-stage">
        <article className="fabless-info-panel is-input">
          <div className="fabless-workflow-heading">
            <span className="fabless-mark" aria-hidden="true">01</span>
            <h3>Design inputs</h3>
          </div>
          <ul>{inputs.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
        <article className="fabless-info-panel is-analysis">
          <div className="fabless-workflow-heading">
            <span className="fabless-mark" aria-hidden="true">02</span>
            <h3>CARAT analysis</h3>
          </div>
          <ol>{customAnalysis.map((item) => <li key={item}>{item}</li>)}</ol>
        </article>
        <article className="fabless-info-panel is-output">
          <div className="fabless-workflow-heading">
            <span className="fabless-mark" aria-hidden="true">03</span>
            <h3>Engineering output</h3>
          </div>
          <ul>{outputs.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
      </div>
      <p className="fabless-applicable">
        <strong>Applicable to</strong>
        SRAM, sense amplifiers, PLLs, SerDes, memory periphery and other Custom MS IP.
      </p>
    </SectionFrame>
  );
}

function FunctionalTimingUseCase() {
  const impacts = [
    ['More targeted guardband', 'Avoid applying the same aging assumption to every path and every workload.'],
    ['Better risk visibility', 'Find paths whose aged behavior diverges even when nominal timing looks similar.'],
    ['Scalable pathway', 'Use ML-assisted projection to scale detailed CARAT analysis to larger digital blocks.'],
  ];

  return (
    <SectionFrame
      className="fabless-functional-timing"
      id="s22"
      description="Start with STA, then apply aging analysis selectively to the paths and blocks that matter most."
      intro="For large digital blocks, the analysis starts from STA and applies detailed aging only to the paths that matter. Aged delays are back-annotated so ECO and margin decisions rest on real activity."
      lead="Make digital timing reliability more functional-aware."
      title="Use Case 3: Functional Timing Reliability"
    >
      <ol className="fabless-timing-flow">
        {timingSteps.map(([title, detail], index) => (
          <li className={index === 2 ? 'is-analysis' : index === 3 ? 'is-action' : ''} key={title}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{title}</h3>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
      <div className="fabless-impact">
        <h3>Potential design impact</h3>
        <div>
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

function FablessStartSection() {
  const steps = [
    ['Select', 'Choose a Custom MS block, critical path set or workload where aging margin is important or uncertain.'],
    ['Calibrate', 'Use foundry / PDK aging data or measured device data to establish the device-aging model.'],
    ['Benchmark', 'Compare RELSYM against the incumbent aging assumption across mission profiles, delay degradation and margin.'],
    ['Integrate', 'Define the handoff into custom simulation, timing signoff, ECO or DFR methodology.'],
  ];

  return (
    <SectionFrame
      className="fab-start"
      description="Use design data the customer already owns."
      id="s23"
      intro="Prove the value on one block, critical path set, or workload using your own design data before a wider rollout."
      lead="Benchmark RELSYM on one high-value block or reliability question."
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
        Demonstrate materially better workload sensitivity, aging prediction or margin insight on a real customer design.
      </p>
    </SectionFrame>
  );
}

export default function FablessSections({ id }) {
  const sections = {
    s15: MarginProblem,
    s16: FablessNeeds,
    s17: DesignPlatform,
    s18: SignoffFlow,
    s19: ValueProposition,
    s20: MissionProfileUseCase,
    s21: CustomMsUseCase,
    s22: FunctionalTimingUseCase,
    s23: FablessStartSection,
    s24: FablessSummary,
  };
  const Section = sections[id];
  return Section ? <Section /> : null;
}
