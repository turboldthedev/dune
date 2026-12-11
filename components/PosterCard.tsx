'use client';

import { useRef } from 'react';
import { fullTitle, type Work } from '@/lib/dune';
import { PosterArt } from './art';
import { useSheet } from './DetailSheet';

/** Poster card with a cursor-following tilt and light sheen. Opens the detail sheet. */
export function PosterCard({ work: w, caption = true, interactive = true }: { work: Work; caption?: boolean; interactive?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { open } = useSheet();

  function onMove(e: React.PointerEvent) {
    const el = ref.current;
    if (!el || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--ry', `${(px - 0.5) * 14}deg`);
    el.style.setProperty('--rx', `${(0.5 - py) * 12}deg`);
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
  }
  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--rx', '0deg');
  }

  return (
    <button
      className="dn-poster"
      data-id={w.id}
      aria-label={`${fullTitle(w, ' ')}, ${w.year}`}
      onClick={interactive ? (e) => open(w.id, e.currentTarget) : undefined}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      tabIndex={interactive ? 0 : -1}
    >
      <div className="dn-poster-frame dn-tilt" ref={ref}>
        <PosterArt work={w} />
        <span className="dn-sheen" aria-hidden="true" />
        {w.upcoming && <span className="dn-tag-soon">SOON</span>}
      </div>
      {caption && (
        <div className="dn-poster-cap">
          <div className="dn-poster-title">{fullTitle(w)}</div>
          <div className="dn-poster-meta">
            {w.date} · {w.label}
          </div>
        </div>
      )}
    </button>
  );
}
