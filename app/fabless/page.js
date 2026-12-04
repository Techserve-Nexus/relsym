import Chapters from '@/components/Chapters';
import FablessSections from '@/components/FablessSections';
import PageBanner from '@/components/PageBanner';
import chapters from '@/lib/chapters.json';

export const metadata = { title: 'Fabless' };

export default function Page() {
  return (
    <Chapters
      items={chapters.fabless}
      customSections={{
        s15: FablessSections,
        s16: FablessSections,
        s17: FablessSections,
        s18: FablessSections,
        s19: FablessSections,
        s20: FablessSections,
        s21: FablessSections,
        s22: FablessSections,
        s24: FablessSections,
      }}
      banner={
        <PageBanner
          eyebrow="FABLESS SOLUTIONS"
          title="Fabless"
          text="Conventional aging margins are increasingly disconnected from real workloads."
          variant="fabless"
        />
      }
    />
  );
}
