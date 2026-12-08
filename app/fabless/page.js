import Chapters from '@/components/Chapters';
import FablessSections from '@/components/FablessSections';
import PageBanner from '@/components/PageBanner';
import chapters from '@/lib/chapters.json';

export const metadata = { title: 'Fabless' };

const NAV_ITEMS = [
  { id: 's15', label: 'Problem' },
  { id: 's16', label: 'Design Needs' },
  { id: 's17', label: 'Platform' },
  { id: 's18', label: 'Signoff Flow' },
  { id: 's19', label: 'Value' },
  { id: 'use-cases', label: 'Use Cases' },
  { id: 's23', label: 'How to Start' },
  { id: 's24', label: 'Summary' },
];

export default function Page() {
  return (
    <Chapters
      items={chapters.fabless}
      navItems={NAV_ITEMS}
      customSections={{
        s15: FablessSections,
        s16: FablessSections,
        s17: FablessSections,
        s18: FablessSections,
        s19: FablessSections,
        s20: FablessSections,
        s21: FablessSections,
        s22: FablessSections,
        s23: FablessSections,
        s24: FablessSections,
      }}
      cta={{
        title: 'Predict circuit aging under real mission profiles.',
        text: 'Benchmark CARAT on one custom block or critical path set using your existing PDK and netlist.',
      }}
      banner={
        <PageBanner
          eyebrow="FABLESS SOLUTIONS"
          title="Fabless"
          text="Conventional aging margins are disconnected from real workloads. Bring physics-based, mission-profile aging into SPICE and STA flows."
          variant="fabless"
          image="/images/hero-fabless.svg"
          imageAlt="Standard-cell rows with an orange critical timing path and clock waveform below"
          highlights={['CARAT Simulation', 'Custom MS & Digital STA', 'PDK & EDA Compatible']}
        />
      }
    />
  );
}
