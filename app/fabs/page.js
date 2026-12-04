import Chapters from '@/components/Chapters';
import PageBanner from '@/components/PageBanner';
import chapters from '@/lib/chapters.json';

export const metadata = { title: 'Fabs' };

export default function Page() {
  return (
    <Chapters
      items={chapters.fabs}
      banner={
        <PageBanner
          eyebrow="FAB SOLUTIONS"
          title="Fabs"
          text="Reliability is becoming a process-development bottleneck."
          variant="fabs"
        />
      }
    />
  );
}
