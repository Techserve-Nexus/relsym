const AT_A_GLANCE = [
  ['Incorporated', 'October 2025'],
  ['Incubated', 'IIT Bombay (Mumbai, India)'],
  ['Exclusive licensing rights', 'From IIT Bombay'],
  ['25+ years of R&D', 'Mahapatra group, EE, IIT Bombay'],
  ['Results validated', 'Published with leading industrial partners'],
  ['Industry engagement', 'Foundry, Fabless, IDM, EDA, Fab-Tool'],
  ['Venture funded', 'Indian VC funds'],
];

const PPAR = [
  { letter: 'P', name: 'Power', definition: 'How much it consumes to execute a task', direction: '▼ Lower is better' },
  { letter: 'P', name: 'Performance', definition: 'How fast it can execute a task', direction: '▲ Higher is better' },
  { letter: 'A', name: 'Area', definition: 'Chip size, cost and yield', direction: '▼ Size & cost   ▲ Yield' },
  { letter: 'R', name: 'Reliability', definition: 'How long it can perform before failing', direction: '▲ Longer is better' },
];

const TECHNOLOGY_TOOLS = [
  ['MCAT', 'MOS Capacitor Analysis Tool'],
  ['BAT', 'BTI Analysis Tool'],
  ['HCAT', 'Hot Carrier Analysis Tool'],
  ['OSSAT', 'Off State Stress Analysis Tool'],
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
    features: ['Measurement artifact correction', 'Decomposition of convoluted aging sub-mechanisms', 'Process impact root-cause analysis'],
    value: ['Reliability parameters correlated to fab process', 'ML-assisted process-skew selection', 'Faster learning cycles'],
  },
  {
    stage: 'Production Monitoring',
    input: 'Transistor data',
    tools: 'BAT · HCAT · OSSAT',
    features: ['Measurement artifact correction', 'Sub-mechanism identification (reference from development)', 'Quick feedback on excursion root cause'],
    value: ['Higher test throughput / coverage', 'Direct pointer to drifted processes', 'Less line down time'],
  },
  {
    stage: 'Circuit Design',
    input: 'Circuit simulation',
    tools: 'CARAT',
    features: ['Functional aging: accurate pin-to-pin delay degradation', 'Handles dynamic toggle / static, turbo / throttle profiles'],
    value: ['Lower guardband margin (timing, power)', 'Less overdesign (area)', 'Prevents field-failure risk'],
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
    traditional: ['No link from failures to process', 'High cost'],
    relsym: ['ML-assisted process feedback', 'Saves cost'],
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

function SlideHeading({ number, eyebrow, title }) {
  return (
    <div className="slide-heading">
      <span className="eyebrow">{number} / {eyebrow}</span>
      <h2>{title}</h2>
    </div>
  );
}

function ProductColumn({ title, subtitle, tools, extraTool, focuses, benefits, useCases, className }) {
  return (
    <article className={`product-panel ${className}`}>
      <div className="product-panel-heading">
        <span className="eyebrow">{title}</span>
        <p>{subtitle}</p>
      </div>
      <div className="product-panel-content">
        {tools ? (
          <div className="product-tools">
            <span className="mini-label">{className === 'technology-panel' ? 'DATA ANALYSIS TOOLS' : 'SIMULATION TOOL'}</span>
            <div className="tool-list">
              {tools.map(([name, description]) => (
                <div className="tool-item" key={name}>
                  <strong>{name}</strong>
                  {description ? <span>{description}</span> : null}
                </div>
              ))}
            </div>
            {extraTool ? <div className="extra-tool">{extraTool}</div> : null}
          </div>
        ) : null}
        {focuses ? (
          <div className="product-focus">
            {focuses.map((item) => <span key={item}>{item}</span>)}
          </div>
        ) : null}
        <div className="product-outcomes">
          <div>
            <span className="mini-label">BENEFITS</span>
            <strong>{benefits[0]}</strong>
            {benefits.slice(1).map((benefit) => <span key={benefit}>{benefit}</span>)}
          </div>
          <div>
            <span className="mini-label">USE CASES</span>
            <div className="use-case-list">
              {useCases.map((useCase) => <span key={useCase}>{useCase}</span>)}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function HomeSlides() {
  return (
    <div className="home-slides">
      <section className="home-title-slide">
        <div className="wrap home-title-layout">
          <div>
            <span className="home-tagline">Reliable Platform for Reliability Simulation™</span>
            <h1>Multi-Scale Reliability Simulation Platform</h1>
            <p>Semiconductor CMOS Technology and Design</p>
          </div>
          <div className="silicon-mark" aria-hidden="true">
            <div className="silicon-ring"><div className="silicon-core" /></div>
            <span>CMOS</span>
          </div>
        </div>
      </section>

      <section className="home-slide wrap at-a-glance">
        <SlideHeading number="01" eyebrow="AT A GLANCE" title="RelSym" />
        <div className="glance-grid">
          {AT_A_GLANCE.map(([label, detail], index) => (
            <article className={`glance-item glance-${index + 1}`} key={label}>
              <span>{label}</span>
              <strong>{detail}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="home-slide problem-slide">
        <div className="wrap">
          <SlideHeading number="02" eyebrow="PROBLEM DEFINITION" title="Requirements of a CMOS chip" />
          <div className="ppar-grid">
            {PPAR.map((item) => (
              <article className={`ppar-item ppar-${item.name.toLowerCase()}`} key={item.name}>
                <span className="ppar-letter">{item.letter}</span>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.definition}</p>
                  <strong>{item.direction}</strong>
                </div>
              </article>
            ))}
          </div>
          <div className="problem-flow">
            <article>
              <span className="mini-label">WHAT’S CHANGING</span>
              <h3>Advanced nodes</h3>
              <p>Shrinking performance / power gains</p>
              <p>Rising wafer price</p>
            </article>
            <article>
              <span className="mini-label">WHAT’S CHANGING</span>
              <h3>AI / HPC demand</h3>
              <p>Reverse supply-voltage scaling</p>
              <p>Thermal issues</p>
            </article>
            <article className="problem-traditional">
              <span className="mini-label">TRADITIONAL APPROACH</span>
              <h3>Optimize for PPA</h3>
              <p>Reliability is an afterthought, managed by guardbands</p>
            </article>
            <article className="problem-penalty">
              <span className="mini-label">PENALTY</span>
              <h3>Penalty</h3>
              <p>Performance, power &amp; area lost to guardbands</p>
            </article>
            <article className="problem-risk">
              <span className="mini-label">RISK</span>
              <h3>Field failure</h3>
              <p>Failure in the field, product returns</p>
            </article>
          </div>
        </div>
      </section>

      <section className="home-slide wrap">
        <SlideHeading number="03" eyebrow="SOFTWARE PRODUCTS" title="Software Products" />
        <div className="products-grid">
          <ProductColumn
            title="Technology Solutions"
            subtitle="Physics-based models"
            tools={TECHNOLOGY_TOOLS}
            extraTool="Fabless – Aging Signoff Calculator"
            benefits={['Fab ecosystem plugin', 'ML-assisted process learning', 'Increased test coverage']}
            useCases={['Tech. development', 'PDK', 'Line monitor']}
            className="technology-panel"
          />
          <ProductColumn
            title="Design Solutions"
            subtitle="Physics-based, PDK & EDA compatible"
            tools={ [['CARAT', 'Circuit Aging Reliability Analysis Tool']] }
            focuses={['Digital', 'Custom Mixed Signal (MS)', 'Library', 'Aging sensors', 'Real-life mission profiles', 'PDK & EDA compatible']}
            benefits={['Design ecosystem plugin', 'ML-assisted scale-up analysis', 'Saves margins and failures']}
            useCases={['Design', 'Signoff', 'Debug', 'Design Technology Co-Optimization (DTCO)', 'Design for Reliability (DFR)']}
            className="design-panel"
          />
        </div>
      </section>

      <section className="home-slide lifecycle-slide">
        <div className="wrap">
          <SlideHeading number="04" eyebrow="SOFTWARE PRODUCTS USE CASES" title="Software Products Use Cases" />
          <div className="lifecycle-header" aria-hidden="true">
            <span>LIFECYCLE STAGE</span><span>TOOLS &amp; INPUT</span><span>FEATURES</span><span>VALUE PROPOSITION</span>
          </div>
          <div className="lifecycle-list">
            {LIFECYCLE.map((item, index) => (
              <article className="lifecycle-row" key={item.stage}>
                <div className="lifecycle-stage">
                  <span className="lifecycle-number">0{index + 1}</span>
                  <h3>{item.stage}</h3>
                </div>
                <div className="lifecycle-tools">
                  <strong>{item.tools}</strong>
                  <span>{item.input}</span>
                </div>
                <ul>{item.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                <ul className="lifecycle-value">{item.value.map((value) => <li key={value}>{value}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-slide wrap advantage-slide">
        <SlideHeading number="05" eyebrow="RELSYM SOLUTIONS ADVANTAGE" title="Relsym Solutions Advantage" />
        <div className="comparison-table">
          <div className="comparison-head comparison-topic" aria-hidden="true" />
          <div className="comparison-head traditional-head">Traditional: empirical analysis</div>
          <div className="comparison-head relsym-head">Relsym: physics-based analysis</div>
          {ADVANTAGES.map((item) => (
            <div className="comparison-row" key={item.topic}>
              <h3>{item.topic}</h3>
              <div className="comparison-cell traditional-cell">
                {item.traditional.map((line) => <p key={line}>{line}</p>)}
              </div>
              <div className="comparison-cell relsym-cell">
                {item.relsym.map((line) => <p key={line}>{line}</p>)}
              </div>
            </div>
          ))}
        </div>
        <p className="advantage-outcome">
          <span>Overall</span>
          High cost, multiple PDK revisions, missed market window
          <b aria-hidden="true">→</b>
          Lower cost, accurate PDK estimation, faster time to market
        </p>
      </section>
    </div>
  );
}
