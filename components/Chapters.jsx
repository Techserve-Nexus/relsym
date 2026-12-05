import { Fragment } from 'react';
import FabComparison from '@/components/FabComparison';
import FabWorkflowSections from '@/components/FabWorkflowSections';

const withoutSlideNumbers = (html) => html.replace(/<span class="eyebrow">\d{1,2}\s*\/[^<]*<\/span>/g, '');

const SECTION_INTROS = {
  s23: 'The customer proves the value on one block, a set of critical paths or one workload, comparing RELSYM with current aging assumptions on its own design data before a wider rollout.',
  s29: 'The customer chooses one open technology decision and a few representative circuits, then checks, using data it already has, whether accounting for aging changes the answer before the first wafer.',
};

function addSectionIntro(html, id) {
  const cleanedHtml = withoutSlideNumbers(html);
  const intro = SECTION_INTROS[id];
  if (!intro) return cleanedHtml;

  const safeIntro = intro.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return cleanedHtml.replace('</h2>', `</h2><p class="section-intro">${safeIntro}</p>`);
}

const SECTION_VISUALS = {
  s18: {
    label: 'DESIGN RELIABILITY WORKFLOW',
    title: 'From foundry data to workload-aware signoff',
    description: 'Add circuit-aging insight to familiar PDK and EDA workflows.',
    steps: [
      ['Foundry inputs', 'PDK and calibrated device-aging data'],
      ['Aging foundation', 'Physics-based device models'],
      ['Circuit analysis', 'CARAT with SPICE or gate-level designs'],
      ['Design insight', 'Mission-profile impact and targeted signoff'],
    ],
  },
  s20: {
    label: 'MISSION-PROFILE FLOW',
    title: 'Model how the product actually operates',
    description: 'Preserve stress history and recovery instead of replacing activity with one average.',
    steps: [
      ['Workload profile', 'Activity, voltage and temperature over time'],
      ['Stress history', 'Capture changing conditions and recovery'],
      ['CARAT simulation', 'Apply calibrated device-aging models'],
      ['Aged performance', 'Assess circuit impact for the real mission'],
    ],
  },
  s26: {
    label: 'PRE-SILICON RELIABILITY',
    title: 'Move the reliability decision earlier',
    description: 'Use the technology data available before the first wafer to make reliability visible.',
    steps: [
      ['Technology pathfinding', 'Compare open process and device choices'],
      ['Early data', 'TCAD and short-loop measurements'],
      ['Aging-aware models', 'Project reliability for each option'],
      ['Pre-silicon decision', 'Include reliability in technology selection'],
    ],
  },
  s28: {
    label: 'DTCO DECISION FLOW',
    title: 'Extend the PPA loop to PPAR before silicon',
    description: 'Keep the existing design-technology loop and make reliability another measurable axis.',
    steps: [
      ['Technology options', 'TCAD and fresh-device models'],
      ['Aging analysis', 'Evaluate calibrated aging by option'],
      ['Circuit simulation', 'Run relevant SPICE and STA scenarios'],
      ['PPAR comparison', 'Choose with aged performance in view'],
    ],
  },
};

function ProcessVisual({ visual }) {
  return (
    <aside className="web-visual-card" aria-label={visual.label}>
      <div className="web-visual-heading">
        <span className="eyebrow">{visual.label}</span>
        <h3>{visual.title}</h3>
        <p>{visual.description}</p>
      </div>
      <ol className="web-visual-steps">
        {visual.steps.map(([title, detail], index) => (
          <li className="web-visual-step" key={title}>
            <span className="web-visual-number">{String(index + 1).padStart(2, '0')}</span>
            <strong>{title}</strong>
            <span>{detail}</span>
          </li>
        ))}
      </ol>
    </aside>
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
              {c.id === 's8' ? (
                <FabComparison />
              ) : /^s(9|10|11|12|13|14)$/.test(c.id) ? (
                <FabWorkflowSections id={c.id} />
              ) : CustomSection ? (
                <CustomSection id={c.id} />
              ) : (
                <section
                  className={`web-section chapter-${c.n}`}
                  id={c.id}
                  dangerouslySetInnerHTML={{ __html: addSectionIntro(c.html, c.id) }}
                />
              )}
              {SECTION_VISUALS[c.id] && !CustomSection ? <ProcessVisual visual={SECTION_VISUALS[c.id]} /> : null}
            </Fragment>
          );
        })}
      </div>
    </>
  );
}
