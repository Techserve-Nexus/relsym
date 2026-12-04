import { Fragment } from 'react';
import FabComparison from '@/components/FabComparison';
import FabWorkflowSections from '@/components/FabWorkflowSections';

const SECTION_VISUALS = {
  s18: { label: 'DESIGN RELIABILITY WORKFLOW', title: 'From foundry data to workload-aware signoff', description: 'Add circuit-aging insight to familiar PDK and EDA workflows.', steps: [['Foundry inputs', 'PDK and calibrated device-aging data'], ['Aging foundation', 'Physics-based device models'], ['Circuit analysis', 'CARAT with SPICE or gate-level designs'], ['Design insight', 'Mission-profile impact and targeted signoff']] },
  s20: { label: 'MISSION-PROFILE FLOW', title: 'Model how the product actually operates', description: 'Preserve stress history and recovery instead of replacing activity with one average.', steps: [['Workload profile', 'Activity, voltage and temperature over time'], ['Stress history', 'Capture changing conditions and recovery'], ['CARAT simulation', 'Apply calibrated device-aging models'], ['Aged performance', 'Assess circuit impact for the real mission']] },
  s26: { label: 'PRE-SILICON RELIABILITY', title: 'Move the reliability decision earlier', description: 'Use the technology data available before the first wafer to make reliability visible.', steps: [['Technology pathfinding', 'Compare open process and device choices'], ['Early data', 'TCAD and short-loop measurements'], ['Aging-aware models', 'Project reliability for each option'], ['Pre-silicon decision', 'Include reliability in technology selection']] },
  s28: { label: 'DTCO DECISION FLOW', title: 'Extend the PPA loop to PPAR before silicon', description: 'Keep the existing design-technology loop and make reliability another measurable axis.', steps: [['Technology options', 'TCAD and fresh-device models'], ['Aging analysis', 'Evaluate calibrated aging by option'], ['Circuit simulation', 'Run relevant SPICE and STA scenarios'], ['PPAR comparison', 'Choose with aged performance in view']] },
};

function ProcessVisual({ visual }) {
  return (
    <aside className="web-visual-card" aria-label={visual.label}>
      <div className="web-visual-heading"><span className="eyebrow">{visual.label}</span><h3>{visual.title}</h3><p>{visual.description}</p></div>
      <ol className="web-visual-steps">
        {visual.steps.map(([title, detail], index) => (
          <li className="web-visual-step" key={title}><span className="web-visual-number">{String(index + 1).padStart(2, '0')}</span><strong>{title}</strong><span>{detail}</span></li>
        ))}
      </ol>
    </aside>
  );
}

function BottleneckSection() {
  const cards = [
    {
      tone: 'layers',
      title: 'More complex degradation',
      text: 'Multiple physical mechanisms overlap; measured shifts can hide the true root cause.',
    },
    {
      tone: 'clock',
      title: 'Slower learning cycles',
      text: 'Long stress tests and repeated process splits make reliability feedback expensive and time-consuming.',
    },
    {
      tone: 'warning',
      title: 'Higher business risk',
      text: 'Over-conservative margins waste PPA; under-estimation increases qualification and field-failure risk.',
    },
  ];

  return (
    <section className="fab-bottleneck-section" id="s7" aria-labelledby="fab-bottleneck-title">
      <div className="fab-bottleneck-heading">
        <h2 id="fab-bottleneck-title">Development Bottleneck for Fab Reliability</h2>
        <img className="fab-bottleneck-logo" src="/brand/logo.png" alt="RELSYM" />
      </div>

      <p className="fab-bottleneck-lead">Reliability is becoming a process-development bottleneck</p>
      <p className="fab-bottleneck-description">Advanced nodes, higher power density and more aggressive operating profiles make traditional guardbanding increasingly costly.</p>

      <div className="fab-bottleneck-cards">
        {cards.map((card) => (
          <article className="fab-bottleneck-card" key={card.title}>
            <div className="fab-bottleneck-card-heading">
              <span className={`fab-bottleneck-icon is-${card.tone}`} aria-hidden="true">
                {card.tone === 'layers' ? (
                  <svg viewBox="0 0 24 24"><path d="m12 3 8 4-8 4-8-4 8-4Z"/><path d="m4 11 8 4 8-4"/><path d="m4 15 8 4 8-4"/></svg>
                ) : card.tone === 'clock' ? (
                  <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/></svg>
                ) : (
                  <svg viewBox="0 0 24 24"><path d="M12 3 3 20h18L12 3Z"/><path d="M12 8v6"/><circle cx="12" cy="17" r="1"/></svg>
                )}
              </span>
              <h3>{card.title}</h3>
            </div>
            <p>{card.text}</p>
          </article>
        ))}
      </div>

      <div className="fab-bottleneck-question">
        <span className="fab-bottleneck-question-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>
        </span>
        <div>
          <span>The core fab question</span>
          <h3>How do we learn faster from reliability data, and connect observed degradation back to the process decisions that caused it?</h3>
        </div>
      </div>
    </section>
  );
}

export default function Chapters({ items, banner, customSections = {} }) {
  return (
    <>
      {banner}
      <div className="web-page wrap">
        {items.map((c) => {
          const CustomSection = customSections[c.id];
          return (
            <Fragment key={c.id}>
              {c.id === 's7' ? <BottleneckSection /> : c.id === 's8' ? <FabComparison /> : /^s(9|10|11|12|13|14)$/.test(c.id) ? <FabWorkflowSections id={c.id} /> : CustomSection ? <CustomSection id={c.id} /> : <section className={`web-section chapter-${c.n}`} id={c.id} dangerouslySetInnerHTML={{ __html: c.html }} />}
              {SECTION_VISUALS[c.id] && !CustomSection ? <ProcessVisual visual={SECTION_VISUALS[c.id]} /> : null}
            </Fragment>
          );
        })}
      </div>
    </>
  );
}
