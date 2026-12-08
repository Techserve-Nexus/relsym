import { Fragment } from 'react';
import Cta from '@/components/Cta';
import FabComparison from '@/components/FabComparison';
import FabWorkflowSections from '@/components/FabWorkflowSections';
import SectionNav from '@/components/SectionNav';
import UseCaseHub from '@/components/UseCaseHub';

const withoutSlideNumbers = (html) => html.replace(/<span class="eyebrow">\d{1,2}\s*\/[^<]*<\/span>/g, '');

const SECTION_INTROS = {
  s23: 'Prove the value on one block, critical path set, or workload using your own design data before a wider rollout.',
  s29: 'Choose one open technology decision and representative circuits, then test with existing data whether aging changes the answer before first silicon.',
};

function addSectionIntro(html, id) {
  const cleanedHtml = withoutSlideNumbers(html);
  const intro = SECTION_INTROS[id];
  if (!intro) return cleanedHtml;

  const safeIntro = intro.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return cleanedHtml.replace(
    '</h2>',
    `</h2><details class="context-toggle"><summary>Engineering context</summary><p>${safeIntro}</p></details>`,
  );
}

const FAB_USE_CASES = [
  { id: 's10', label: 'Screen Process Options Earlier' },
  { id: 's11', label: 'Data to Process Learning' },
  { id: 's12', label: 'Actionable Production Monitoring' },
];

const FABLESS_USE_CASES = [
  { id: 's20', label: 'Mission-Profile Aging' },
  { id: 's21', label: 'Custom MS Blocks' },
  { id: 's22', label: 'Functional Timing Reliability' },
];

export default function Chapters({ items, banner, customSections = {}, navItems, cta }) {
  let fabUseCasesRendered = false;
  let fablessUseCasesRendered = false;

  return (
    <>
      {banner}
      {navItems && navItems.length > 0 ? <SectionNav items={navItems} label="Sections" /> : null}
      <div className="web-page wrap">
        {items.map((c) => {
          if (c.id === 's10' || c.id === 's11' || c.id === 's12') {
            if (fabUseCasesRendered) return null;
            fabUseCasesRendered = true;
            return (
              <UseCaseHub
                key="fab-use-cases"
                family="fabs"
                eyebrow="FAB WORKFLOW USE CASES"
                title="Three Ways Fabs Deploy RELSYM"
                subtitle="Select Use Cases to see the details"
                items={FAB_USE_CASES}
              />
            );
          }

          if (c.id === 's20' || c.id === 's21' || c.id === 's22') {
            if (fablessUseCasesRendered) return null;
            fablessUseCasesRendered = true;
            return (
              <UseCaseHub
                key="fabless-use-cases"
                family="fabless"
                eyebrow="DESIGN FLOW USE CASES"
                title="Three Ways Design Teams Use CARAT"
                subtitle="Select Use Cases to see the details"
                items={FABLESS_USE_CASES}
              />
            );
          }

          const CustomSection = customSections[c.id];
          return (
            <Fragment key={c.id}>
              {c.id === 's8' ? (
                <FabComparison />
              ) : c.id === 's9' || c.id === 's7' || c.id === 's13' || c.id === 's14' ? (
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
            </Fragment>
          );
        })}
      </div>
      {cta ? <Cta title={cta.title} text={cta.text} /> : <Cta />}
    </>
  );
}
