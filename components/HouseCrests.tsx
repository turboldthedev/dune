'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { byId, fullTitle, houses, works, type HouseSource, type Work } from '@/lib/dune';
import { Crest } from './crests';
import { PosterArt } from './art';
import { HeroTitle, Reveal } from './fx';
import { useSheet } from './DetailSheet';

const sourceLabel: Record<HouseSource, string> = {
  novels: 'In the novels',
  games: 'In the games',
  unrecorded: 'Unrecorded',
};

type Filter = 'all' | HouseSource;

export function HouseCrests() {
  const [id, setId] = useState('atreides');
  const [filter, setFilter] = useState<Filter>('all');
  const [dir, setDir] = useState(1);
  const idx = houses.findIndex((h) => h.id === id);
  const h = houses[idx];
  const { open } = useSheet();
  const shown = houses.filter((x) => filter === 'all' || x.source === filter);
  const appears = (h.works ?? []).map((w) => byId(works, w)).filter((x): x is Work => !!x);

  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, (v) => v * -18), { stiffness: 90, damping: 14 });
  const ry = useSpring(useTransform(mx, (v) => v * 22), { stiffness: 90, damping: 14 });
  const shineX = useTransform(mx, (v) => `${50 + v * 80}%`);
  const shineY = useTransform(my, (v) => `${40 + v * 60}%`);

  function pick(next: string) {
    const ni = houses.findIndex((x) => x.id === next);
    setDir(ni >= idx ? 1 : -1);
    setId(next);
  }
  function step(d: number) {
    const list = shown.length ? shown : houses;
    const i = list.findIndex((x) => x.id === id);
    const next = list[((i < 0 ? 0 : i) + d + list.length) % list.length];
    setDir(d);
    setId(next.id);
  }

  const counts: Record<Filter, number> = { all: houses.length, novels: 0, games: 0, unrecorded: 0 };
  houses.forEach((x) => counts[x.source]++);

  return (
    <section className="dn-page-pad dn-hx">
      <div className="dn-hx-top">
        <div className="dn-hx-copy">
          <Reveal>
            <p className="dn-eyebrow dn-eyebrow--spice">{houses.length} houses · one Landsraad</p>
          </Reveal>
          <HeroTitle first="Great" second="Houses" />
          <Reveal delay={0.3}>
            <p className="dn-quote" style={{ marginTop: 24, fontSize: 20 }}>
              “The spice must flow.”<cite>Dune · David Lynch, 1984</cite>
            </p>
          </Reveal>

          <div className="dn-hx-panel" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={h.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                <div className="dn-hx-tags">
                  <span className="dn-hx-source" style={{ ['--tint' as string]: h.tint }}>
                    <i className="dn-dot" style={{ background: h.tint }} />
                    {sourceLabel[h.source]}
                  </span>
                  <span className="dn-hx-count">
                    <b>{String(idx + 1).padStart(2, '0')}</b> / {houses.length}
                  </span>
                </div>
                <h2 className="title dn-hx-name">{h.name}</h2>
                <p className="dn-hx-blazon">{h.blazon}</p>

                {h.about ? (
                  <p className="dn-body" style={{ marginTop: 14 }}>{h.about}</p>
                ) : (
                  <p className="dn-hx-empty">
                    No record in the archive yet. Its crest survives; its history has not reached us.
                  </p>
                )}

                {(h.seat || h.leader || h.knownFor || h.creed) && (
                  <dl className="dn-kv">
                    {h.seat && (<div><dt>Seat</dt><dd>{h.seat}</dd></div>)}
                    {h.leader && (<div><dt>Leads</dt><dd>{h.leader}</dd></div>)}
                    {h.knownFor && (<div style={{ gridColumn: 'span 2' }}><dt>Known for</dt><dd>{h.knownFor}</dd></div>)}
                    {h.creed && (
                      <div style={{ gridColumn: 'span 2' }}>
                        <dt>Creed</dt>
                        <dd style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 18 }}>{h.creed}</dd>
                      </div>
                    )}
                  </dl>
                )}

                {h.facts && h.facts.length > 0 && (
                  <ol className="dn-facts dn-facts--single" style={{ marginTop: 18 }}>
                    {h.facts.map((f, i) => (
                      <motion.li key={i} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.08 }}>
                        <span className="dn-fact-n">{String(i + 1).padStart(2, '0')}</span>
                        <span>{f}</span>
                      </motion.li>
                    ))}
                  </ol>
                )}

                {appears.length > 0 && (
                  <div style={{ marginTop: 18 }}>
                    <div className="dn-section-h"><p className="dn-eyebrow">Appears in</p></div>
                    <div className="dn-appears-row">
                      {appears.map((x) => (
                        <button key={x.id} className="dn-appear" onClick={(e) => open(x.id, e.currentTarget)} aria-label={`${fullTitle(x, ' ')}, ${x.year}`}>
                          <span className="dn-poster-frame"><PosterArt work={x} bare /></span>
                          <span className="dn-poster-meta">{x.year}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="dn-hx-stage">
          <motion.div
            className="dn-hx-feature"
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              mx.set((e.clientX - r.left) / r.width - 0.5);
              my.set((e.clientY - r.top) / r.height - 0.5);
            }}
            onPointerLeave={() => { mx.set(0); my.set(0); }}
            style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000, ['--tint' as string]: h.tint }}
          >
            <span className="dn-hx-halo" aria-hidden="true" />
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={h.id}
                className="dn-hx-crest"
                custom={dir}
                initial={{ rotateY: dir * -100, opacity: 0, scale: 0.85 }}
                animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                exit={{ rotateY: dir * 100, opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <Crest id={h.id} size={300} title={`${h.name} crest: ${h.blazon}`} />
                <motion.span className="dn-hx-gloss" style={{ left: shineX, top: shineY }} aria-hidden="true" />
              </motion.div>
            </AnimatePresence>
            <span className="dn-hx-floor" aria-hidden="true" />
          </motion.div>
          <div className="dn-hx-arrows">
            <button className="dn-btn dn-btn--ghost" onClick={() => step(-1)} aria-label="Previous house">←</button>
            <span className="dn-eyebrow">{h.short}</span>
            <button className="dn-btn dn-btn--ghost" onClick={() => step(1)} aria-label="Next house">→</button>
          </div>
        </div>
      </div>

      <div className="dn-hx-wallhead">
        <div className="dn-section-h"><p className="dn-eyebrow">The crest wall</p></div>
        <div className="dn-filter" style={{ padding: 0 }} role="toolbar" aria-label="Filter houses">
          {(['all', 'novels', 'games', 'unrecorded'] as Filter[]).map((f) => (
            <motion.button key={f} className="dn-chip" aria-pressed={filter === f} onClick={() => setFilter(f)} whileTap={{ scale: 0.94 }}>
              {f === 'all' ? 'All' : sourceLabel[f]} <span className="dn-chip-count">{counts[f]}</span>
            </motion.button>
          ))}
        </div>
      </div>

      <motion.div
        className="dn-hx-wall"
        layout
        role="listbox"
        aria-label="Houses"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); step(1); }
          if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); step(-1); }
        }}
      >
        <AnimatePresence mode="popLayout">
          {shown.map((x, i) => (
            <motion.button
              key={x.id}
              layout
              role="option"
              aria-selected={x.id === id}
              className={`dn-hx-tile${x.source === 'unrecorded' ? ' is-unrecorded' : ''}`}
              style={{ ['--tint' as string]: x.tint, ['--d' as string]: `${(i % 7) * 0.35}s` }}
              onClick={() => pick(x.id)}
              initial={{ opacity: 0, y: 30, rotateX: -40 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, transition: { delay: i * 0.04, duration: 0.5 } }}
              exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.95 }}
              tabIndex={-1}
            >
              <span className="dn-hx-tile-crest">
                <Crest id={x.id} size={96} />
              </span>
              <span className="dn-hx-tile-name">{x.short}</span>
              <span className="dn-hx-tile-src">{sourceLabel[x.source]}</span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
