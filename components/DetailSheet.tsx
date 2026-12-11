'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { byId, fullTitle, initials, works, type Work } from '@/lib/dune';
import { PosterArt } from './art';
import { useMedia } from './MediaContext';
import type { MediaInfo } from '@/lib/tmdb';

interface SheetCtx {
  open: (id: string, from?: HTMLElement | null) => void;
  close: () => void;
}
const Ctx = createContext<SheetCtx>({ open: () => {}, close: () => {} });
export const useSheet = () => useContext(Ctx);

export function SheetProvider({ children }: { children: React.ReactNode }) {
  const [id, setId] = useState<string | null>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  const open = useCallback((next: string, from?: HTMLElement | null) => {
    if (from) returnTo.current = from;
    setId(next);
  }, []);
  const close = useCallback(() => {
    setId(null);
    const el = returnTo.current;
    returnTo.current = null;
    if (el) requestAnimationFrame(() => el.focus());
  }, []);

  useEffect(() => {
    if (!id) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    addEventListener('keydown', onKey);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [id, close]);

  const work = id ? byId(works, id) : undefined;

  return (
    <Ctx.Provider value={{ open, close }}>
      {children}
      <AnimatePresence>
        {work && (
          <motion.div
            key="scrim"
            className="dn-scrim dn-scrim--fixed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            <Sheet work={work} onClose={close} onPick={(next) => setId(next)} />
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

function Sheet({ work: w, onClose, onPick }: { work: Work; onClose: () => void; onPick: (id: string) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const rel = w.related.map((r) => byId(works, r)).filter((x): x is Work => !!x);
  const media = useMedia(w.id);
  const info = media.info;
  const stats = statsFor(w, info);
  const [trailer, setTrailer] = useState(false);

  useEffect(() => {
    closeRef.current?.focus();
    bodyRef.current?.scrollTo({ top: 0 });
    setTrailer(false);
  }, [w.id]);

  return (
    <motion.div
      ref={bodyRef}
      className="dn-sheet"
      role="dialog"
      aria-modal="true"
      aria-label={w.title}
      initial={{ y: 60, opacity: 0, scale: 0.97 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      exit={{ y: 40, opacity: 0, scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 260, damping: 28 }}
      onKeyDown={(e) => {
        if (e.key !== 'Tab' || !bodyRef.current) return;
        const f = bodyRef.current.querySelectorAll<HTMLElement>('button');
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }}
    >
      <button ref={closeRef} className="dn-sheet-close" aria-label="Close" onClick={onClose}>
        ×
      </button>
      <AnimatePresence mode="wait">
        <motion.div
          key={w.id}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
        >
          <div className={`dn-sheet-head${media.backdrop ? ' has-backdrop' : ''}`}>
            {media.backdrop && (
              <motion.span
                className="dn-sheet-backdrop"
                style={{ backgroundImage: `url(${media.backdrop})` }}
                initial={{ opacity: 0, scale: 1.12 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.4, ease: 'easeOut' }}
                aria-hidden="true"
              />
            )}
            <motion.div
              className="dn-poster-frame dn-sheet-poster"
              initial={{ rotateY: -25, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <PosterArt work={w} />
            </motion.div>
            <div>
              <h2 className="title" style={{ margin: 0, textTransform: 'uppercase', color: 'var(--ink)' }}>
                {w.title} {w.subtitle && <span style={{ color: 'var(--spice)' }}>{w.subtitle}</span>}
              </h2>
              <div className="dn-sheet-meta">
                <span>{w.date}</span>
                <b>{w.era}</b>
                <span>{w.label.toUpperCase()}</span>
              </div>
              <div className="dn-badges">
                <span className="dn-badge">
                  {w.kind === 'book' ? 'Author' : w.kind === 'film' ? 'Director' : 'Created by'} · {w.creator}
                </span>
                {w.upcoming && (
                  <span className="dn-badge" style={{ borderColor: 'var(--spice)', color: 'var(--spice)' }}>
                    Upcoming
                  </span>
                )}
              </div>
              <p className="dn-body">{w.synopsis}</p>
              {(info?.genres?.length || info?.trailer) && (
                <div className="dn-sheet-actions">
                  {info?.genres?.map((g) => (
                    <span key={g} className="dn-genre">{g}</span>
                  ))}
                  {info?.trailer && (
                    <button className="dn-btn dn-btn--primary dn-btn--sm" onClick={() => setTrailer((t) => !t)} aria-expanded={trailer}>
                      {trailer ? 'Hide trailer ×' : 'Watch trailer →'}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          <AnimatePresence initial={false}>
            {trailer && info?.trailer && (
              <motion.div
                className="dn-trailer"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <div className="dn-trailer-frame">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${info.trailer}?autoplay=1&rel=0&modestbranding=1`}
                    title={`${fullTitle(w, ' ')} trailer`}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {stats.length > 0 && (
            <dl className="dn-stat-strip">
              {stats.map(([k, v], i) => (
                <motion.div key={k} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 + i * 0.06 }}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </motion.div>
              ))}
            </dl>
          )}

          {w.story && (
            <div className="dn-section">
              <div className="dn-section-h">
                <p className="dn-eyebrow">The story</p>
              </div>
              <p className="dn-sheet-story">{w.story}</p>
            </div>
          )}

          {w.facts && w.facts.length > 0 && (
            <div className="dn-section" style={{ paddingTop: 0 }}>
              <div className="dn-section-h">
                <p className="dn-eyebrow">Did you know</p>
              </div>
              <ol className="dn-facts">
                {w.facts.map((f, i) => (
                  <motion.li key={i} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.08 }}>
                    <span className="dn-fact-n">{String(i + 1).padStart(2, '0')}</span>
                    <span>{f}</span>
                  </motion.li>
                ))}
              </ol>
            </div>
          )}

          {info?.crew && info.crew.length > 0 && (
            <div className="dn-section" style={{ paddingTop: 0 }}>
              <div className="dn-section-h">
                <p className="dn-eyebrow">Made by</p>
              </div>
              <dl className="dn-kv dn-crew">
                {info.crew.map(([role, names]) => (
                  <div key={role}>
                    <dt>{role}</dt>
                    <dd>{names.join(', ')}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div className="dn-section" style={{ paddingTop: 0 }}>
            <div className="dn-section-h">
              <p className="dn-eyebrow">{w.kind === 'book' ? 'Key figures' : 'Key figures · cast'}</p>
            </div>
            <div className="dn-figures">
              {w.figures.map((f, i) => (
                <motion.div
                  key={f[0] + i}
                  className="dn-figure"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05 }}
                >
                  <Avatar name={f[0]} photo={media.cast?.[f[1]]} />
                  <div>
                    <strong>{f[0]}</strong>
                    <span>{f[1]}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          {rel.length > 0 && (
            <div className="dn-section" style={{ paddingTop: 0 }}>
              <div className="dn-section-h">
                <p className="dn-eyebrow">Connected works</p>
              </div>
              <div className="dn-related">
                {rel.map((r) => (
                  <button key={r.id} data-id={r.id} onClick={() => onPick(r.id)}>
                    <div className="dn-poster-frame">
                      <PosterArt work={r} bare />
                    </div>
                    <div>
                      <div className="dn-poster-title">{fullTitle(r)}</div>
                      <div className="dn-poster-meta">{r.label}</div>
                    </div>
                    <span className="dn-poster-meta">{r.year} →</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

function Avatar({ name, photo }: { name: string; photo?: string }) {
  const [ok, setOk] = useState(true);
  return (
    <span className={`dn-avatar${photo && ok ? ' has-photo' : ''}`}>
      {photo && ok ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photo} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setOk(false)} />
      ) : (
        initials(name)
      )}
    </span>
  );
}

const books = works.filter((x) => x.kind === 'book');

function money(n: number) {
  return n >= 1e9 ? `$${(n / 1e9).toFixed(2).replace(/0$/, '')}B` : `$${Math.round(n / 1e6)}M`;
}

function duration(min: number) {
  const h = Math.floor(min / 60), m = min % 60;
  return h ? `${h}h ${String(m).padStart(2, '0')}m` : `${m} min`;
}

/** The numbers strip: TMDB figures for screen works, series position for novels. */
function statsFor(w: Work, info?: MediaInfo): [string, string][] {
  const out: [string, string][] = [];
  if (w.kind === 'book') {
    out.push(['Novel', `${books.findIndex((b) => b.id === w.id) + 1} of ${books.length}`]);
    out.push(['Published', String(w.year)]);
    out.push(['Set in', w.era]);
    return out;
  }
  if (!info) return [['Released', w.date], ['Set in', w.era]];
  if (w.kind === 'film') {
    if (info.runtime) out.push(['Runtime', duration(info.runtime)]);
    if (info.rating) out.push(['TMDB rating', `${info.rating.toFixed(1)} / 10`]);
    if (info.budget) out.push(['Budget', money(info.budget)]);
    if (info.revenue) out.push(['Box office', money(info.revenue)]);
  } else {
    if (info.seasons) out.push(['Seasons', String(info.seasons)]);
    if (info.episodes) out.push(['Episodes', String(info.episodes)]);
    if (info.runtime) out.push(['Episode', `~${info.runtime} min`]);
    if (info.rating) out.push(['TMDB rating', `${info.rating.toFixed(1)} / 10`]);
    if (info.network && out.length < 4) out.push(['Network', info.network]);
  }
  if (out.length < 2) out.push(['Released', w.date], ['Set in', w.era]);
  return out.slice(0, 4);
}
