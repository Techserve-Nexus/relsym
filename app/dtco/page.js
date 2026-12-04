import SolutionPage from '@/components/SolutionPage';
import { SOLUTIONS } from '@/lib/solutions';
import chapters from '@/lib/chapters.json';

export const metadata = { title: 'DTCO Solutions', description: 'Bring reliability into design technology co-optimization: evaluate PPAR before silicon.' };

export default function Page() {
  return <SolutionPage data={SOLUTIONS.dtco} chapters={chapters.dtco} />;
}
