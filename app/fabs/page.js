import Chapters from '@/components/Chapters';
import FabWorkflowSections from '@/components/FabWorkflowSections';
import PageBanner from '@/components/PageBanner';
import chapters from '@/lib/chapters.json';

export const metadata = { title: 'Fabs' };

export default function Page() {
  return (
    <Chapters
      items={chapters.fabs}
      customSections={{ s7: FabWorkflowSections }}
      banner={
        <PageBanner
          eyebrow="FAB SOLUTIONS"
          title="Fabs"
          text="Reliability is becoming a process-development bottleneck."
          variant="fabs"
          image="/images/wafer-process.jpg"
          imageAlt="Gloved technician handling a wafer inside semiconductor fabrication equipment."
        />
      }
    />
  );
}
