import Chapters from '@/components/Chapters';
import FabWorkflowSections from '@/components/FabWorkflowSections';
import PageBanner from '@/components/PageBanner';
import chapters from '@/lib/chapters.json';

export const metadata = { title: 'Fabs' };

const NAV_ITEMS = [
  { id: 's7', label: 'Bottleneck' },
  { id: 's8', label: 'Comparison' },
  { id: 's9', label: 'Platform' },
  { id: 'use-cases', label: 'Use Cases' },
  { id: 's13', label: 'How to Start' },
  { id: 's14', label: 'Summary' },
];

export default function Page() {
  return (
    <Chapters
      items={chapters.fabs}
      navItems={NAV_ITEMS}
      customSections={{ s7: FabWorkflowSections }}
      cta={{
        title: 'Turn fab reliability data into faster process learning.',
        text: 'Benchmark MCAT, BAT, HCAT, and OSSAT on a dataset your fab already owns.',
      }}
      banner={
        <PageBanner
          eyebrow="FAB SOLUTIONS"
          title="Fabs"
          text="Reliability is becoming a process-development bottleneck. Separate overlapping degradation mechanisms and close the process loop faster."
          variant="fabs"
          image="/images/hero-fab.svg"
          imageAlt="Semiconductor wafer die grid showing a passing green die and two flagged orange excursion dies"
          highlights={['MCAT · BAT · HCAT · OSSAT', 'Pathfinding to Production', 'Root-Cause Feedback']}
        />
      }
    />
  );
}
