'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { byId, fullTitle, works, worlds, type Work, type World } from '@/lib/dune';
import { Orb, PosterArt } from './art';
import { HeroTitle, Reveal, usePrefersReducedMotion } from './fx';
import { useSheet } from './DetailSheet';

const center = worlds[0];
// Keep planets and their labels inside the framed map.
const mx_ = (v: number) => 9 + v * 0.82;
const my_ = (v: number) => 8 + v * 0.8;

function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = usePrefersReducedMotion();
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext('2d');
    if (!cv || !ctx) return;
    let raf = 0, W = 0, H = 0;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const stars = Array.from({ length: 160 }, () => ({ x: Math.random(), y: Math.random(), s: Math.random() * 1.2 + 0.2, p: Math.random() * Math.PI * 2 }));
    const size = () => { W = cv.offsetWidth; H = cv.offsetHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size();
    const draw = (t: number) => {
      const col = getComputedStyle(document.documentElement).getPropertyValue('--ink-faint').trim();
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = col;
      for (const s of stars) {
        ctx.globalAlpha = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t / 900 + s.p));
        ctx.fillRect(s.x * W, s.y * H, s.s, s.s);
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    addEventListener('resize', size);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); };
  }, [reduce]);
  return <canvas ref={ref} className="dn-stars" aria-hidden="true" />;
}

function Planet({ w, on, dim, onPick, mx, my }: { w: World; on: boolean; dim: boolean; onPick: () => void; mx: MotionValue<number>; my: MotionValue<number> }) {
  const depth = w.r / 11;
  const x = useTransform(mx, (v) => v * 30 * depth);
  const y = useTransform(my, (v) => v * 20 * depth);
  const px = w.r * 7;
  return (
    <motion.button
      className={`dn-planet${dim ? ' is-dim' : ''}`}
      aria-pressed={on}
      aria-label={`${w.name}, ${w.alias}`}
      onClick={onPick}
      style={{ left: `${mx_(w.x)}%`, top: `${my_(w.y)}%`, x, y }}
      initial={{ opacity: 0, scale: 0.4 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.2 + Math.hypot(w.x - center.x, w.y - center.y) / 80, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <span className="dn-planet-body" style={{ width: px, height: px }}>
        {on && <span className="dn-planet-ping" aria-hidden="true" />}
        <Orb world={w} size={px} moons />
      </span>
      <b>{w.name}</b>
      <small>{w.alias}</small>
      <span className="dn-planet-tip" aria-hidden="true">{w.knownFor}</span>
    </motion.button>
  );
}

/** A spark folds space from the last world, through Arrakis, to the new one. */
function Fold({ from, to }: { from: World; to: World }) {
  const pts = [from, center, to].filter((p, i, a) => i === 0 || p.id !== a[i - 1].id);
  if (pts.length < 2) return null;
  const xs = pts.map((p) => `${mx_(p.x)}%`), ys = pts.map((p) => `${my_(p.y)}%`);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'} ${mx_(p.x)} ${my_(p.y)}`).join(' ');
  return (
    <>
      <svg className="dn-fold-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <motion.path
          d={d}
          className="dn-fold-trail"
          initial={{ pathLength: 0, opacity: 1 }}
          animate={{ pathLength: 1, opacity: [1, 1, 0] }}
          transition={{ pathLength: { duration: 1, ease: 'easeInOut' }, opacity: { duration: 1.8, times: [0, 0.6, 1] } }}
        />
      </svg>
      <motion.span
        className="dn-fold-spark"
        aria-hidden="true"
        initial={{ left: xs[0], top: ys[0], opacity: 0, scale: 0.4 }}
        animate={{ left: xs, top: ys, opacity: [0, 1, 1, 0], scale: [0.4, 1.2, 1, 2.4] }}
        transition={{ duration: 1, ease: 'easeInOut', opacity: { duration: 1.3, times: [0, 0.1, 0.75, 1] }, scale: { duration: 1.3 } }}
      />
    </>
  );
}

function WorldPanel({ w, index, onStep }: { w: World; index: number; onStep: (d: number) => void }) {
  const { open } = useSheet();
  const appears = (w.works ?? []).map((id) => byId(works, id)).filter((x): x is Work => !!x);
  const facts: [string, string | undefined][] = [
    ['System', w.system],
    ['Ruled by', w.rule],
    ['Terrain', w.terrain],
    ['Climate', w.climate],
    ['Peoples', w.peoples],
    ['Known for', w.knownFor],
  ];
  return (
    <div className="dn-world-panel" aria-live="polite">
      <div className="dn-world-nav">
        <button className="dn-btn dn-btn--ghost" onClick={() => onStep(-1)} aria-label="Previous world">←</button>
        <span className="dn-world-count">
          <b>{String(index + 1).padStart(2, '0')}</b> / {String(worlds.length).padStart(2, '0')}
        </span>
        <button className="dn-btn dn-btn--ghost" onClick={() => onStep(1)} aria-label="Next world">→</button>
      </div>
      <AnimatePresence mode="wait">
        <motion.article
          key={w.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <div className="dn-world-head">
            <motion.span
              className="dn-world-orb"
              initial={{ scale: 0.5, rotate: -50, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 140, damping: 14 }}
            >
              <Orb world={w} size={128} moons />
            </motion.span>
            <div>
              <p className="dn-eyebrow dn-eyebrow--spice">{w.rule}{w.system ? ` · ${w.system}` : ''}</p>
              <h3 className="dn-world-name">{w.name}</h3>
              <p className="dn-world-alias">{w.alias}</p>
            </div>
          </div>
          <p className="dn-world-story">{w.story ?? w.about}</p>

          <dl className="dn-world-facts">
            {facts.filter(([, v]) => v).map(([k, v], i) => (
              <motion.div key={k} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </motion.div>
            ))}
          </dl>

          {w.places && w.places.length > 0 && (
            <div className="dn-world-block">
              <div className="dn-section-h"><p className="dn-eyebrow">Places</p></div>
              <div className="dn-places">
                {w.places.map((p, i) => (
                  <motion.span key={p} className="dn-place" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 + i * 0.04 }}>
                    <i className="dn-dot" style={{ background: 'var(--spice)' }} />
                    {p}
                  </motion.span>
                ))}
              </div>
            </div>
          )}

          {w.facts && w.facts.length > 0 && (
            <div className="dn-world-block">
              <div className="dn-section-h"><p className="dn-eyebrow">Did you know</p></div>
              <ol className="dn-facts dn-facts--single">
                {w.facts.map((f, i) => (
                  <motion.li key={i} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.08 }}>
                    <span className="dn-fact-n">{String(i + 1).padStart(2, '0')}</span>
                    <span>{f}</span>
                  </motion.li>
                ))}
              </ol>
            </div>
          )}

          {appears.length > 0 && (
            <div className="dn-world-block">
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
        </motion.article>
      </AnimatePresence>
    </div>
  );
}

export function WorldMap() {
  const [id, setId] = useState('arrakis');
  const [trip, setTrip] = useState<{ from: string; to: string; n: number } | null>(null);
  const index = worlds.findIndex((x) => x.id === id);
  const w = worlds[index];
  const reduce = usePrefersReducedMotion();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 50, damping: 18 });
  const smy = useSpring(my, { stiffness: 50, damping: 18 });

  function pick(next: string) {
    if (next === id) return;
    setTrip((t) => ({ from: id, to: next, n: (t?.n ?? 0) + 1 }));
    setId(next);
  }
  const step = (d: number) => pick(worlds[(index + d + worlds.length) % worlds.length].id);

  return (
    <section className="dn-page-pad dn-worlds-page">
      <div className="dn-worlds-hero">
        <div>
          <Reveal>
            <p className="dn-eyebrow dn-eyebrow--spice">Nine worlds · one supply line</p>
          </Reveal>
          <HeroTitle first="Known" second="Worlds" />
        </div>
        <Reveal delay={0.3}>
          <p className="dn-body" style={{ maxWidth: 460 }}>
            Every power in the Imperium needs the spice, so every road runs through one desert planet. Pick a world, or use the arrow keys, to fold space to it.
          </p>
        </Reveal>
      </div>
      <div className="dn-worlds-wrap">
        <div className="dn-worlds-stick">
          <div
            className="dn-worlds"
            role="group"
            aria-label="Map of the known worlds"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); step(1); }
              if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); step(-1); }
            }}
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              mx.set((e.clientX - r.left) / r.width - 0.5);
              my.set((e.clientY - r.top) / r.height - 0.5);
            }}
            onPointerLeave={() => { mx.set(0); my.set(0); }}
          >
            <Starfield />
            <span className="dn-nebula" aria-hidden="true" />
            <div className="dn-orbits" style={{ left: `${mx_(center.x)}%`, top: `${my_(center.y)}%` }} aria-hidden="true">
              <i /><i /><i />
            </div>
            <svg className="dn-links" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {worlds.slice(1).map((x, i) => (
                <motion.line
                  key={x.id}
                  className={x.id === id ? 'is-on' : ''}
                  x1={mx_(center.x)}
                  y1={my_(center.y)}
                  x2={mx_(x.x)}
                  y2={my_(x.y)}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.4 + i * 0.08 }}
                />
              ))}
              {id !== center.id && (
                <line key={id} className="dn-link-pulse" x1={mx_(center.x)} y1={my_(center.y)} x2={mx_(w.x)} y2={my_(w.y)} />
              )}
            </svg>
            {trip && !reduce && <Fold key={trip.n} from={byId(worlds, trip.from)!} to={byId(worlds, trip.to)!} />}
            {worlds.map((x) => (
              <Planet key={x.id} w={x} on={x.id === id} dim={x.id !== id && x.id !== center.id} onPick={() => pick(x.id)} mx={smx} my={smy} />
            ))}
            <span className="dn-map-legend" aria-hidden="true">Arrakis at the centre · every route folds through it</span>
          </div>
          <div className="dn-world-strip" role="toolbar" aria-label="Choose a world">
            {worlds.map((x) => (
              <button key={x.id} className="dn-world-chip" aria-pressed={x.id === id} onClick={() => pick(x.id)} title={x.name}>
                <Orb world={x} size={22} />
                <span>{x.name}</span>
              </button>
            ))}
          </div>
        </div>
        <WorldPanel w={w} index={index} onStep={step} />
      </div>
    </section>
  );
}
