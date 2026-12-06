import Link from 'next/link';

const PPAR = [
  { letter: 'P', icon: '⚡', name: 'Power', definition: 'How much it consumes to execute a task', direction: '▼ Lower is better' },
  { letter: 'P', icon: '↗', name: 'Performance', definition: 'How fast it can execute a task', direction: '▲ Higher is better' },
  { letter: 'A', icon: '▦', name: 'Area', definition: 'Chip size, cost and yield', direction: '▼ Size & cost   ▲ Yield' },
  { letter: 'R', icon: '!', name: 'Reliability', definition: 'How long it can perform before failing', direction: '▲ Longer is better' },
];

const TECHNOLOGY_TOOLS = [
  ['MCAT', 'Metal-Oxide-Semiconductor (MOS) Capacitor Analysis Tool'],
  ['BAT', 'Bias Temperature Instability (BTI) Analysis Tool'],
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

function SlideHeading({ eyebrow, title }) {
  return (
    <div className="slide-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
    </div>
  );
}

function ProductColumn({ title, icon, toolsLabel, tools, focuses, benefits, useCases, benefitsBetweenUseCases = false }) {
  const benefitsBlock = (
    <div className="product-benefits" key="benefits">
      <span className="mini-label">BENEFITS</span>
      <ul>{benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul>
    </div>
  );

  return (
    <article className="product-panel">
      <div className="product-panel-heading">
        <span className="product-icon" aria-hidden="true">{icon}</span>
        <div>
          <h3>{title}</h3>
          <p>Physics-based models</p>
        </div>
      </div>
      <div className="product-panel-content">
        <div className="product-tools">
          <span className="mini-label">{toolsLabel}</span>
          <div className="product-tool-list">
            {tools.map(([name, description]) => (
              <div className="product-tool-row" key={name}>
                <strong>{name}</strong>
                <span>{description}</span>
              </div>
            ))}
          </div>
        </div>
        {focuses ? (
          <div className="product-focus">
            {focuses.map((item) => <span key={item}>{item}</span>)}
          </div>
        ) : null}
        {useCases.flatMap(({ label, items }, index) => {
          const itemsBlock = (
            <div className="product-use-case" key={label}>
              <span className="mini-label">{label}</span>
              <div className="use-case-list">
                {items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </div>
          );
          return benefitsBetweenUseCases && index === 0 ? [itemsBlock, benefitsBlock] : [itemsBlock];
        })}
        {!benefitsBetweenUseCases ? benefitsBlock : null}
      </div>
    </article>
  );
}

export default function HomeSlides() {
  return (
    <div className="home-slides">
      <section className="home-title-slide">
        <div className="wrap home-title-layout">
          <div className="home-title-copy">
            <span className="home-tagline">Reliable Platform for Reliability Simulation™</span>
            <h1>Multi-Scale Reliability Simulation Platform</h1>
            <p>Semiconductor CMOS Technology and Design</p>
          </div>
        </div>
      </section>

      <section className="home-slide company-overview wrap">
        <SlideHeading eyebrow="COMPANY OVERVIEW" title="Predicting Chip Aging Before It Causes Failures" />
        <p className="company-overview-lead">
          Two forces are reshaping semiconductor design. The Artificial Intelligence (AI) boom demands faster, more energy-efficient computing, while vehicles are becoming computers on wheels, with chips that must work flawlessly for well over a decade in harsh conditions. Yet the billions of transistors inside every chip age under heat and electrical stress, which can degrade performance and trigger failures years after deployment.
        </p>
        <aside className="overview-question">
          <span>THE QUESTION BEHIND RELSYM</span>
          <strong>What if engineers could predict these weaknesses before they become failures, and unlock more performance while using less power?</strong>
        </aside>
        <div className="company-overview-copy">
          <p>
            RELSYM Solutions Pvt. Ltd. was co-founded by Prof. Souvik Mahapatra and Sahana Mukherjee. Spun out of Prof. Mahapatra’s research at the Indian Institute of Technology (IIT) Bombay and incubated at the Society for Innovation and Entrepreneurship (SINE), IIT Bombay, the company translates more than 25 years of research into software that analyzes transistor aging and identifies emerging reliability risks.
          </p>
          <p>
            Chips need safety margins large enough to operate reliably over their lifetime, but not so large that performance is held back. Over-conservative designs leave computing power untapped; aggressive designs risk early degradation. AI chips push margins down to save power, while automotive chips push them up to guarantee safety over a long life. Both need margins set by physics, not guesswork. More accurate margins can also reduce power consumption across energy-hungry AI data centers.
          </p>
        </div>
        <div className="overview-markets" id="market-solutions">
          <h3>RELSYM’s physics-based engine serves the whole industry</h3>
          <div className="overview-market-grid">
            <Link href="/fabs" className="overview-market-card">
              <span className="overview-market-copy">
                <strong>FABS</strong>
                <span>Deeper insight into degradation mechanisms for process qualification.</span>
                <b>Explore Fabs <i aria-hidden="true">↗</i></b>
              </span>
            </Link>
            <Link href="/fabless" className="overview-market-card">
              <span className="overview-market-copy">
                <strong>FABLESS</strong>
                <span>Workload-aware aging analysis for design teams.</span>
                <b>Explore Fabless <i aria-hidden="true">↗</i></b>
              </span>
            </Link>
            <Link href="/dtco" className="overview-market-card">
              <span className="overview-market-copy">
                <strong>DTCO</strong>
                <span>Reliability brought into Design Technology Co-Optimization before silicon.</span>
                <b>Explore DTCO <i aria-hidden="true">↗</i></b>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="home-slide problem-slide" id="problem-definition">
        <div className="wrap">
          <SlideHeading eyebrow="THE CHALLENGE" title="Problem Definition" />
          <p className="problem-intro">
            Every chip is judged on Power, Performance, Area and Reliability. As node gains shrink and AI / High-Performance Computing (HPC) pushes chips harder, treating reliability as an afterthought—covered by blanket guardbands—costs customers more in lost PPA and field-failure risk.
          </p>
          <h3 className="problem-requirements-title">Requirements of a Complementary Metal-Oxide-Semiconductor (CMOS) chip</h3>
          <div className="ppar-grid">
            {PPAR.map((item) => (
              <article className={`ppar-item ppar-${item.name.toLowerCase()}`} key={item.name}>
                <span className="ppar-letter" aria-hidden="true">{item.icon}</span>
                <div>
                  <h3>{item.name} <span>({item.letter})</span></h3>
                  <p>{item.definition}</p>
                  <strong>{item.direction}</strong>
                </div>
              </article>
            ))}
          </div>
          <div className="problem-flow">
            <h3 className="problem-flow-heading">What’s changing</h3>
            <div className="problem-change-grid">
              <article>
                <span className="problem-flow-icon" aria-hidden="true">↗</span>
                <div>
                  <h4>Advanced nodes</h4>
                  <ul><li>Shrinking performance / power gains</li><li>Rising wafer price</li></ul>
                </div>
              </article>
              <article>
                <span className="problem-flow-icon" aria-hidden="true">▤</span>
                <div>
                  <h4>AI / HPC demand</h4>
                  <ul><li>Reverse supply-voltage scaling</li><li>Thermal issues</li></ul>
                </div>
              </article>
            </div>
            <span className="problem-flow-arrow" aria-hidden="true">▼</span>
            <article className="problem-traditional">
              <span className="mini-label">TRADITIONAL APPROACH</span>
              <h3>Optimize for PPA</h3>
              <p>Reliability is an afterthought, managed by guardbands.</p>
            </article>
            <span className="problem-flow-arrow" aria-hidden="true">▼</span>
            <div className="problem-outcome-grid">
              <article className="problem-penalty">
                <span className="mini-label">PENALTY</span>
                <h3>Lost design margin</h3>
                <p>Performance, power and area lost to blanket guardbands.</p>
                <ul><li>Larger cells</li><li>Extra timing slack</li><li>Slower clocks</li><li>Higher voltage</li></ul>
              </article>
              <article className="problem-risk">
                <span className="mini-label">RISK</span>
                <h3>Field failure</h3>
                <p>Failure in the field, product returns.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="home-slide wrap">
        <SlideHeading eyebrow="RELSYM SOLUTIONS" title="Software Products" />
        <p className="products-intro">
          RELSYM offers two families of physics-based tools. Its Technology Solutions help fabs extract real insight from reliability test data, while its Design Solutions bring accurate, workload-aware aging into existing Process Design Kit (PDK) and Electronic Design Automation (EDA) flows for fabless teams.
        </p>
        <div className="products-grid">
          <ProductColumn
            title="Technology Solutions"
            icon="▥"
            toolsLabel="DATA ANALYSIS TOOLS"
            tools={TECHNOLOGY_TOOLS}
            useCases={[
              { label: 'USE CASES (FABS)', items: ['Technology development', 'PDK', 'Line monitor'] },
              { label: 'USE CASES (FABLESS)', items: ['Physics-based Aging Signoff Calculator'] },
            ]}
            benefits={['Fab ecosystem plugin', 'Machine Learning (ML)-assisted process learning', 'Increased test coverage']}
            benefitsBetweenUseCases
          />
          <ProductColumn
            title="Design Solutions"
            icon="▦"
            toolsLabel="SIMULATION TOOL"
            tools={ [['CARAT', 'Circuit Aging Reliability Analysis Tool']] }
            focuses={['Digital', 'Custom Mixed Signal (MS)', 'Library characterization', 'Aging sensors', 'Real-life mission profiles', 'PDK & EDA compatible']}
            useCases={[
              { label: 'USE CASES', items: ['Design', 'Signoff', 'Debug', 'Design Technology Co-Optimization (DTCO)', 'Design for Reliability (DFR)'] },
            ]}
            benefits={['Design ecosystem plugin', 'ML-assisted scale-up analysis', 'Saves margins and failures']}
          />
        </div>
      </section>

      <section className="home-slide lifecycle-slide">
        <div className="wrap">
          <SlideHeading eyebrow="SOFTWARE PRODUCTS USE CASES" title="Software Products Use Cases" />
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
        <SlideHeading eyebrow="RELSYM SOLUTIONS ADVANTAGE" title="RELSYM Solutions Advantage" />
        <div className="comparison-table">
          <div className="comparison-head comparison-topic" aria-hidden="true" />
          <div className="comparison-head traditional-head">Traditional: empirical analysis</div>
          <div className="comparison-head relsym-head">RELSYM: physics-based analysis</div>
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
        <div className="advantage-outcome" role="region" aria-label="Overall comparison summary">
          <span className="advantage-outcome-badge">Overall</span>
          <div className="advantage-outcome-flow">
            <div className="advantage-outcome-side is-traditional">
              <strong className="advantage-outcome-label">Traditional</strong>
              <span className="advantage-outcome-arrow" aria-hidden="true">→</span>
              <span className="advantage-outcome-text">High cost, multiple PDK revisions, missed market window</span>
            </div>
            <span className="advantage-outcome-divider" aria-hidden="true">→</span>
            <div className="advantage-outcome-side is-relsym">
              <strong className="advantage-outcome-label">RELSYM</strong>
              <span className="advantage-outcome-arrow" aria-hidden="true">→</span>
              <span className="advantage-outcome-text">Lower cost, accurate PDK estimation, faster time to market</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
