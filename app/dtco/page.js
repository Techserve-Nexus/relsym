import Chapters from '@/components/Chapters';
import DtcoSections from '@/components/DtcoSections';
import PageBanner from '@/components/PageBanner';
import chapters from '@/lib/chapters.json';

export const metadata = { title: 'DTCO' };

const NAV_ITEMS = [
  { id: 's25', label: 'PPA vs PPAR' },
  { id: 's26', label: 'Pre-Silicon' },
  { id: 's27', label: 'TCAD → CARAT' },
  { id: 's28', label: 'Ranking' },
  { id: 's29', label: 'How to Start' },
  { id: 's30', label: 'Summary' },
];

export default function Page() {
  return (
    <Chapters
      items={chapters.dtco}
      navItems={NAV_ITEMS}
      customSections={{
        s25: DtcoSections,
        s26: DtcoSections,
        s27: DtcoSections,
        s28: DtcoSections,
        s29: DtcoSections,
        s30: DtcoSections,
      }}
      cta={{
        title: 'Optimize PPAR before the first wafer is taped out.',
        text: 'Benchmark RELSYM on one open technology decision using your existing TCAD and early device data.',
      }}
      banner={
        <PageBanner
          eyebrow="DESIGN TECHNOLOGY CO-OPTIMIZATION"
          title="DTCO"
          text="Design Technology Co-Optimization still adds reliability only after silicon. Bring calibrated aging physics into the loop on day one."
          variant="dtco"
          image="/images/hero-dtco.svg"
          imageAlt="FinFET device cross-section with three fins and wrap-around gate linked to a circuit chip with a PPAR badge"
          highlights={['PPA → PPAR', 'Pre-Silicon Ranking', 'TCAD → BAT/HCAT/OSSAT → CARAT']}
        />
      }
    />
  );
}
