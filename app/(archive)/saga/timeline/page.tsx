import type { Metadata } from 'next';
import { HeroTitle, Reveal } from '@/components/fx';
import { SagaTimeline } from '@/components/SagaTimeline';

export const metadata: Metadata = { title: 'Saga timeline' };

export default function TimelinePage() {
  return (
    <>
      <section className="dn-page-pad dn-tl-hero">
        <Reveal>
          <p className="dn-eyebrow dn-eyebrow--spice">Scroll to follow the cable</p>
        </Reveal>
        <HeroTitle first="The" second="Timeline" />
        <Reveal delay={0.3}>
          <p className="dn-body" style={{ maxWidth: 520, marginTop: 16 }}>
            One line of spice runs from the first novel to the next season. Each work lights as the line reaches it.
          </p>
        </Reveal>
      </section>
      <SagaTimeline />
    </>
  );
}
