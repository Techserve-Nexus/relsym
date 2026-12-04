import SolutionPage from '@/components/SolutionPage';
import { SOLUTIONS } from '@/lib/solutions';
import chapters from '@/lib/chapters.json';

export const metadata = { title: 'Fab Solutions', description: 'Physics-based reliability analysis for technology pathfinding, process development and production monitoring.' };

export default function Page() {
  return <SolutionPage data={SOLUTIONS.fabs} chapters={chapters.fabs} />;
}
