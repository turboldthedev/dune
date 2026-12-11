'use client';

import { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { chronicle } from '@/lib/dune';
import { HeroTitle, Reveal } from './fx';

export function LoreChronicle() {
  const box = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 70%', 'end 70%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('is-seen')),
      { threshold: 0.4, rootMargin: '0px 0px -10% 0px' },
    );
    el.querySelectorAll('.dn-chron-item').forEach((x) => io.observe(x));
    return () => io.disconnect();
  }, []);

  return (
    <section className="dn-page-pad dn-chron-wrap">
      <Reveal>
        <p className="dn-eyebrow dn-eyebrow--spice">Twenty thousand years in eight steps</p>
      </Reveal>
      <div style={{ marginTop: 8 }}>
        <HeroTitle first="The" second="Chronicle" as="h2" size="clamp(32px, 4.4vw, 56px)" inline />
      </div>
      <div className="dn-chron" ref={box}>
        <motion.span className="dn-chron-fill" style={{ scaleY: fill }} aria-hidden="true" />
        {chronicle.map((c, k) => {
          const meta = (
            <div className="dn-chron-side dn-chron-meta" style={k % 2 ? { textAlign: 'left' } : undefined}>
              <div className="dn-era">{c.era}</div>
              <p className="dn-eyebrow" style={{ marginTop: 6 }}>
                {c.work}
              </p>
            </div>
          );
          const body = (
            <div className="dn-chron-side" style={k % 2 ? { textAlign: 'right' } : undefined}>
              <p className="dn-eyebrow">{c.n}</p>
              <h4>{c.title}</h4>
              <p>{c.text}</p>
            </div>
          );
          return (
            <div className="dn-chron-item" key={c.n}>
              {k % 2 ? body : meta}
              <div className="dn-chron-num">{c.n}</div>
              {k % 2 ? meta : body}
            </div>
          );
        })}
      </div>
    </section>
  );
}
