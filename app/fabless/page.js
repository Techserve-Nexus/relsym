import SolutionPage from '@/components/SolutionPage';
import { SOLUTIONS } from '@/lib/solutions';
import chapters from '@/lib/chapters.json';

export const metadata = { title: 'Fabless Solutions', description: 'Workload-aware, physics-based circuit aging that fits existing fabless design flows.' };

export default function Page() {
  return <SolutionPage data={SOLUTIONS.fabless} chapters={chapters.fabless} />;
}
