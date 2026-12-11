'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { tones, type Work, type World } from '@/lib/dune';
import { usePosterImage } from './MediaContext';

/** Remote art that fades in when loaded and falls back to generated art if it fails. */
function Photo({ src, onFail }: { src: string; onFail: () => void }) {
  const [ready, setReady] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  // Images can finish before hydration attaches onLoad, so check and listen natively.
  useEffect(() => {
    const img = ref.current;
    if (!img) return;
    const check = () => {
      if (!img.complete) return;
      if (img.naturalWidth > 0) setReady(true);
      else onFail();
    };
    check();
    img.addEventListener('load', check);
    img.addEventListener('error', onFail);
    return () => {
      img.removeEventListener('load', check);
      img.removeEventListener('error', onFail);
    };
  }, [src, onFail]);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      className={`dn-art dn-photo${ready ? ' is-ready' : ''}`}
      src={src}
      alt=""
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onLoad={() => setReady(true)}
      onError={onFail}
    />
  );
}

/** Poster art: licensed or TMDB image when available, else the generated desert scene. */
export function PosterArt({ work: w, bare = false }: { work: Work; bare?: boolean }) {
  const src = usePosterImage(w);
  const [failed, setFailed] = useState(false);
  const fail = useCallback(() => setFailed(true), []);
  if (src && !failed) {
    return (
      <>
        <GeneratedArt work={w} bare />
        <Photo src={src} onFail={fail} />
        <span className="dn-photo-grade" aria-hidden="true" />
        {!bare && <span className="dn-art-kind">{w.kind === 'book' ? 'NOVEL' : w.kind === 'film' ? 'FILM' : 'SERIES'}</span>}
      </>
    );
  }
  return <GeneratedArt work={w} bare={bare} />;
}

/** Generated poster art: sky band, sun disc (two moons for films), three dune ridges, title. */
export function GeneratedArt({ work: w, bare = false }: { work: Work; bare?: boolean }) {
  const t = tones[(w.tone || 0) % tones.length];
  const sunX = 30 + ((w.year * 7) % 40);
  const sunY = 26 + ((w.year * 3) % 14);
  const sunR = 9 + (w.year % 5);
  const kind = w.kind === 'book' ? 'NOVEL' : w.kind === 'film' ? 'FILM' : 'SERIES';
  const gid = `sky-${w.id}`;
  return (
    <>
      <svg className="dn-art" viewBox="0 0 100 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={t[0]} />
            <stop offset="0.62" stopColor={t[1]} />
            <stop offset="1" stopColor={t[2]} />
          </linearGradient>
        </defs>
        <rect width="100" height="150" fill={`url(#${gid})`} />
        <g className="dn-art-sky">
          <circle className="dn-art-sun" cx={sunX} cy={sunY} r={sunR} fill={t[2]} opacity="0.85" />
          {w.kind === 'film' && <circle cx={sunX + 22} cy={sunY + 8} r={sunR / 2.4} fill={t[2]} opacity="0.5" />}
        </g>
        <path className="dn-art-ridge r1" d="M0 98 C 22 84, 38 86, 56 96 S 86 92, 100 84 L100 150 L0 150 Z" fill="#c9a56b" opacity="0.9" />
        <path className="dn-art-ridge r2" d="M0 112 C 18 104, 34 102, 52 114 S 82 118, 100 104 L100 150 L0 150 Z" fill="#6b4a26" />
        <path className="dn-art-ridge r3" d="M0 128 C 30 118, 60 124, 100 120 L100 150 L0 150 Z" fill="#2a1a0b" />
        {w.kind === 'series' && <path d="M46 113 q4 -6 8 0" stroke="#2a1a0b" strokeWidth="1.4" fill="none" />}
      </svg>
      {!bare && (
        <>
          <span className="dn-art-kind">{kind}</span>
          <span className="dn-art-title">
            {w.title.toUpperCase()}
            {w.subtitle && <em>{w.subtitle.toUpperCase()}</em>}
          </span>
          <span className="dn-art-year">{w.year}</span>
        </>
      )}
    </>
  );
}

/** A cut gem tinted by a token name: crown facets, table, glint and a sparkle. No house emblems. */
export function Gem({ token, size = 72 }: { token: string; size?: number }) {
  const c = `var(--${token})`;
  const id = `gem-${token}`;
  return (
    <svg className="dn-gem" width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" style={{ overflow: 'visible' }}>
      <defs>
        <radialGradient id={`${id}-core`} cx="50%" cy="38%" r="60%">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="0.45" style={{ stopColor: c }} stopOpacity="0.2" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.35" />
        </radialGradient>
        <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.5" />
        </linearGradient>
      </defs>
      <ellipse className="dn-gem-floor" cx="50" cy="96" rx="26" ry="3.5" style={{ fill: c }} opacity="0.35" />
      {/* body */}
      <polygon points="50,4 86,30 76,82 24,82 14,30" fill={c} />
      <polygon points="50,4 86,30 76,82 24,82 14,30" fill={`url(#${id}-core)`} />
      {/* crown */}
      <polygon points="50,4 68,17 50,24 32,17" fill="#ffffff" opacity="0.42" />
      <polygon points="68,17 86,30 64,34 50,24" fill="#ffffff" opacity="0.2" />
      <polygon points="32,17 14,30 36,34 50,24" fill="#ffffff" opacity="0.3" />
      <polygon points="36,34 50,24 64,34 50,44" fill="#ffffff" opacity="0.16" />
      {/* pavilion */}
      <polygon points="64,34 86,30 76,82" fill="#000000" opacity="0.2" />
      <polygon points="14,30 36,34 24,82" fill="#ffffff" opacity="0.07" />
      <polygon points="36,34 50,44 24,82" fill="#000000" opacity="0.12" />
      <polygon points="64,34 50,44 76,82" fill="#000000" opacity="0.3" />
      <polygon points="50,44 24,82 76,82" fill="#000000" opacity="0.4" />
      <polygon points="50,4 86,30 76,82 24,82 14,30" fill="none" stroke={`url(#${id}-edge)`} strokeWidth="0.8" />
      {/* moving glint */}
      <polygon className="dn-gem-shine" points="50,4 62,13 50,40 38,13" fill="#ffffff" opacity="0" />
      <g className="dn-gem-sparkle" transform="translate(30 20)">
        <path d="M0 -7 L1.2 -1.2 L7 0 L1.2 1.2 L0 7 L-1.2 1.2 L-7 0 L-1.2 -1.2 Z" fill="#ffffff" />
      </g>
    </svg>
  );
}

/** A layered planet: textured surface by world type, drifting bands, night-side lights, shade, moons. */
export function Orb({ world: w, size, className = '', moons = false }: { world: World; size: number; className?: string; moons?: boolean }) {
  const [a, b, c] = w.colors;
  const seed = [...w.id].reduce((n, ch) => n + ch.charCodeAt(0), 0);
  const tilt = (seed % 50) - 25;
  const surface = w.surface ?? (w.id === 'arrakis' ? 'desert' : 'temperate');
  const style = {
    width: size,
    height: size,
    ['--p0' as string]: a,
    ['--p1' as string]: b,
    ['--p2' as string]: c,
    ['--tilt' as string]: `${tilt}deg`,
    ['--spin' as string]: `${24 + (seed % 20)}s`,
  } as React.CSSProperties;
  const count = moons ? w.moons ?? 0 : 0;
  return (
    <span className={`dn-orb-wrap ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <span className={`dn-orb dn-orb--${surface}${w.id === 'arrakis' ? ' dn-orb--dune' : ''}`} style={style}>
        {w.image ? <span className="dn-orb-surface" style={{ backgroundImage: `url(${w.image})` }} /> : <span className="dn-orb-surface" />}
        <span className="dn-orb-bands" />
        <span className="dn-orb-detail" />
        <span className="dn-orb-shade" />
      </span>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="dn-moon-orbit"
          style={{ ['--r' as string]: `${size * (0.78 + i * 0.22)}px`, ['--t' as string]: `${14 + i * 9}s`, ['--o' as string]: `${i * 140}deg` }}
        >
          <span className="dn-moon" style={{ width: Math.max(5, size * (0.1 - i * 0.03)), height: Math.max(5, size * (0.1 - i * 0.03)) }} />
        </span>
      ))}
    </span>
  );
}
