import Chapters from '@/components/Chapters';
import DtcoSections from '@/components/DtcoSections';
import PageBanner from '@/components/PageBanner';
import chapters from '@/lib/chapters.json';

export const metadata = { title: 'DTCO' };

export default function Page() {
  return (
    <Chapters
      items={chapters.dtco}
      customSections={{
        s25: DtcoSections,
        s26: DtcoSections,
        s27: DtcoSections,
        s28: DtcoSections,
        s30: DtcoSections,
      }}
      banner={
        <PageBanner
          eyebrow="DESIGN TECHNOLOGY CO-OPTIMIZATION"
          title="DTCO"
          text="Design Technology Co-Optimization still adds reliability only after silicon."
          variant="dtco"
        />
      }
    />
  );
}
