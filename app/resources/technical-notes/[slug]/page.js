import { notFound } from 'next/navigation';
import Hero from '@/components/Hero';
import Cta from '@/components/Cta';
import { TECH_NOTES } from '@/lib/site';

// Technical notes / white papers: pages are created but HIDDEN in the first release.
// They return 404 (and are not linked or in the sitemap) until SHOW_TECH_NOTES=true is set at build time.
export const metadata = { robots: { index: false, follow: false } };

export function generateStaticParams() {
  return TECH_NOTES.map((n) => ({ slug: n.slug }));
}

export default function TechnicalNote({ params }) {
  const note = TECH_NOTES.find((n) => n.slug === params.slug);
  if (process.env.SHOW_TECH_NOTES !== 'true' || !note) notFound();
  return (
    <>
      <Hero eyebrow="TECHNICAL NOTE" title={note.title}>
        <p>Content for this technical note will be published here.</p>
      </Hero>
      <Cta />
    </>
  );
}
