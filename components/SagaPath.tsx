'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { kindDot, kindLabel, works, type WorkKind } from '@/lib/dune';
import { PosterCard } from './PosterCard';
import { usePrefersReducedMotion } from './fx';

type Filter = 'all' | WorkKind;

function colsFor(width: number) {
  if (width >= 1000) return 5;
  if (width >= 740) return 4;
  if (width >= 500) return 3;
  return 2;
}

export function SagaPath() {
  const [kind, setKind] = useState<Filter>('all');
  const [cols, setCols] = useState(5);
  const [d, setD] = useState('');
  const pathBox = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const list = works.filter((w) => kind === 'all' || w.kind === kind);
  const listRef = useRef(list);
  listRef.current = list;

  // Draw the winding path through each card's centre using layout offsets
  // (unaffected by hover and layout-animation transforms).
  const draw = useCallback(() => {
    const g = grid.current;
    if (!g) return;
    const live = new Set(listRef.current.map((w) => w.id));
    const items = [...g.querySelectorAll<HTMLElement>('[data-slot]')].filter((el) => live.has(el.dataset.slot!));
    if (!items.length) return setD('');
    const ox = g.offsetLeft, oy = g.offsetTop;
    const c = colsFor(g.clientWidth);
    const pt = (el: HTMLElement) => {
      const f = el.querySelector<HTMLElement>('.dn-poster-frame')!;
      return { x: ox + el.offsetLeft + f.offsetWidth / 2, y: oy + el.offsetTop + f.offsetHeight / 2, l: ox + el.offsetLeft, r: ox + el.offsetLeft + el.offsetWidth, b: oy + el.offsetTop + el.offsetHeight, t: oy + el.offsetTop };
    };
    let p = '';
    items.forEach((el, i) => {
      const a = pt(el);
      if (i === 0) p += `M ${a.x} ${a.y}`;
      else if (i % c === 0) {
        const prev = pt(items[i - 1]);
        const px = prev.r + 16, py = prev.y;
        const lx = a.l - 16;
        const gy = (prev.b + a.t) / 2;
        p += ` L ${px} ${py} C ${px + 40} ${py}, ${px + 40} ${gy}, ${px - 20} ${gy} L ${lx + 20} ${gy} C ${lx - 40} ${gy}, ${lx - 40} ${a.y}, ${lx} ${a.y} L ${a.x} ${a.y}`;
      } else p += ` L ${a.x} ${a.y}`;
    });
    setD(p);
  }, []);

  useLayoutEffect(() => {
    const g = grid.current;
    if (!g) return;
    const ro = new ResizeObserver(() => {
      setCols(colsFor(g.clientWidth));
      draw();
    });
    ro.observe(g);
    return () => ro.disconnect();
  }, [draw]);

  useEffect(() => {
    const id = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(id);
  }, [kind, cols, draw]);

  const counts = { all: works.length, book: 0, film: 0, series: 0 } as Record<Filter, number>;
  works.forEach((w) => counts[w.kind]++);
  const filters: Filter[] = ['all', 'book', 'film', 'series'];

  return (
    <div className="dn-saga">
      <div className="dn-filter" role="toolbar" aria-label="Filter works by kind">
        {filters.map((k) => (
          <motion.button
            key={k}
            className="dn-chip"
            aria-pressed={kind === k}
            onClick={() => setKind(k)}
            whileTap={{ scale: 0.94 }}
          >
            {k === 'all' ? (
              <>All · {counts.all}</>
            ) : (
              <>
                <i className="dn-dot" style={{ background: kindDot[k] }} />
                {kindLabel[k]} <span className="dn-chip-count">{counts[k]}</span>
              </>
            )}
          </motion.button>
        ))}
      </div>
      <div className="dn-path" ref={pathBox} style={{ ['--cols' as string]: cols }}>
        <svg className="dn-path-svg" aria-hidden="true">
          {d && (
            <>
              <motion.path
                key={d}
                d={d}
                initial={{ pathLength: reduce ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2.2, ease: [0.4, 0, 0.2, 1] }}
              />
              {!reduce && (
                <circle r="3.5" className="dn-path-spark">
                  <animateMotion key={d} dur={`${Math.max(10, list.length * 1.6)}s`} repeatCount="indefinite" path={d} begin="2.2s" />
                </circle>
              )}
            </>
          )}
        </svg>
        <motion.div className="dn-path-grid" ref={grid} layout>
          <AnimatePresence mode="popLayout" initial={true}>
            {list.map((w, i) => (
              <motion.div
                key={w.id}
                data-slot={w.id}
                layout
                initial={{ opacity: 0, y: 40, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: i * 0.05, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] } }}
                exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.25 } }}
              >
                <PosterCard work={w} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
