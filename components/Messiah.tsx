'use client';

import { useCallback, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { byId, works } from '@/lib/dune';
import { Countdown } from './Countdown';
import { HeroTitle, Reveal } from './fx';
import { PosterCard } from './PosterCard';
import { Backdrop } from './Backdrop';

const film = byId(works, 'dune-part-three-2026')!;
const before = film.related.map((id) => byId(works, id)!);

const credits: [string, string][] = [
  ['Director', film.creator],
  ['Based on', 'Dune Messiah (1969)'],
  ['Score', 'Hans Zimmer'],
  ...film.figures.slice(0, 3).map(([role, actor]) => [role.split(' ')[0], actor] as [string, string]),
];

export function Messiah() {
  const [showing, setShowing] = useState(false);
  const onLabel = useCallback((s: boolean) => setShowing(s), []);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, (v) => v * -16), { stiffness: 90, damping: 15 });
  const ry = useSpring(useTransform(mx, (v) => v * 18), { stiffness: 90, damping: 15 });

  return (
    <>
      <section className="dn-hero dn-page-pad dn-messiah dn-hero--backdrop">
        <Backdrop workId="dune-part-three-2026" />
        <div>
          <Reveal>
            <p className="dn-eyebrow dn-eyebrow--spice">The epic conclusion</p>
          </Reveal>
          <div style={{ marginTop: 10 }}>
            <HeroTitle first="Dune" second="Part Three" size="clamp(40px, 5.6vw, 72px)" />
          </div>
          <Reveal delay={0.3}>
            <p className="dn-quote" style={{ margin: '22px 0 6px', fontSize: 20 }}>
              “I’m not afraid to die. But I must not die yet.”<cite>Paul Atreides · Part Three teaser, 2026</cite>
            </p>
            <p className="dn-body" style={{ margin: '16px 0 20px' }}>
              Denis Villeneuve adapts Dune Messiah. The war is won; the jihad is not over.
            </p>
          </Reveal>
          <Reveal delay={0.45}>
            <p className="dn-eyebrow">{showing ? 'Now showing' : 'In theaters · 2026.12.18'}</p>
            <div style={{ marginTop: 10 }}>
              <Countdown onLabel={onLabel} />
            </div>
          </Reveal>
          <motion.dl
            className="dn-kv dn-credits"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.6 } } }}
          >
            {credits.map(([k, v]) => (
              <motion.div key={k} variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>
        <motion.div
          className="dn-messiah-poster"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            mx.set((e.clientX - r.left) / r.width - 0.5);
            my.set((e.clientY - r.top) / r.height - 0.5);
          }}
          onPointerLeave={() => { mx.set(0); my.set(0); }}
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <span className="dn-messiah-sun" aria-hidden="true" />
          <motion.div className="dn-messiah-float" style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}>
            <PosterCard work={film} caption={false} />
          </motion.div>
        </motion.div>
      </section>

      <section className="dn-page-pad">
        <Reveal>
          <div className="dn-section-h">
            <p className="dn-eyebrow">Before the premiere</p>
          </div>
        </Reveal>
        <div className="dn-before">
          {before.map((w, i) => (
            <Reveal key={w.id} delay={i * 0.12}>
              <PosterCard work={w} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
