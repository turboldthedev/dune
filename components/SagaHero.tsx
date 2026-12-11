'use client';

import { useEffect } from 'react';
import { animate, motion, useMotionValue, useTransform } from 'framer-motion';
import { byId, kindLabel, works, type WorkKind } from '@/lib/dune';
import { PosterArt } from './art';
import { HeroTitle, Reveal } from './fx';
import { useSheet } from './DetailSheet';
import { Backdrop } from './Backdrop';

function Num({ to, delay = 0 }: { to: number; delay?: number }) {
  const mv = useMotionValue(0);
  const t = useTransform(mv, (x) => Math.round(x).toString().padStart(2, '0'));
  useEffect(() => {
    const c = animate(mv, to, { duration: 1.4, delay, ease: 'easeOut' });
    return () => c.stop();
  }, [mv, to, delay]);
  return <motion.span>{t}</motion.span>;
}

const fan = ['dune-1965', 'dune-part-two-2024', 'dune-part-three-2026'].map((id) => byId(works, id)!);

export function SagaHero({ title = 'Saga', eyebrow = 'Sixty years of the desert' }: { title?: string; eyebrow?: string }) {
  const { open } = useSheet();
  const counts: Record<WorkKind, number> = { book: 0, film: 0, series: 0 };
  works.forEach((w) => counts[w.kind]++);
  const first = works[0].year, last = works[works.length - 1].year;

  return (
    <section className="dn-hero dn-page-pad dn-hero--backdrop">
      <Backdrop workId="dune-part-two-2024" />
      <div>
        <Reveal>
          <p className="dn-eyebrow dn-eyebrow--spice">{eyebrow}</p>
        </Reveal>
        <HeroTitle first="The" second={title} />
        <Reveal delay={0.35}>
          <p className="dn-body" style={{ maxWidth: 480, marginTop: 20 }}>
            Every novel, film and series in release order, from {first} to {last}. Open any work for its era, its people and the works it connects to.
          </p>
        </Reveal>
        <Reveal delay={0.5}>
          <dl className="dn-stats">
            {(Object.keys(counts) as WorkKind[]).map((k, i) => (
              <div key={k}>
                <dt>{kindLabel[k]}</dt>
                <dd>
                  <Num to={counts[k]} delay={0.6 + i * 0.15} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
      <div className="dn-fan" aria-label="Featured works">
        {fan.map((w, i) => (
          <motion.button
            key={w.id}
            className="dn-fan-card"
            aria-label={`${w.title}${w.subtitle ? ' ' + w.subtitle : ''}, ${w.year}`}
            onClick={(e) => open(w.id, e.currentTarget)}
            style={{ zIndex: i === 2 ? 3 : i, ['--i' as string]: i - 1 }}
            initial={{ opacity: 0, y: 80, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: (i - 1) * 9 }}
            transition={{ delay: 0.3 + i * 0.15, type: 'spring', stiffness: 90, damping: 14 }}
            whileHover={{ y: -18, rotate: (i - 1) * 4, scale: 1.04, zIndex: 4 }}
          >
            <div className="dn-poster-frame">
              <PosterArt work={w} />
              {w.upcoming && <span className="dn-tag-soon">SOON</span>}
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
