'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { works } from '@/lib/dune';
import { PosterCard } from './PosterCard';

const STEP = 260;
const TOP0 = 90;

export function SagaTimeline() {
  const inner = useRef<HTMLDivElement>(null);
  const c1 = useRef<SVGPathElement>(null);
  const c2 = useRef<SVGPathElement>(null);
  const head = useRef<SVGGElement>(null);
  const [width, setWidth] = useState(0);
  const [reached, setReached] = useState(-1);
  const itemW = width < 600 ? 120 : 150;
  const height = TOP0 + works.length * STEP + 120;

  const layout = works.map((_, i) => {
    const side = i % 2 ? 0.68 : 0.32;
    const x = width * side - itemW / 2;
    const y = TOP0 + i * STEP;
    return { x, y, cx: x + itemW / 2, cy: y + 40, side };
  });
  let d = `M ${width / 2} 50`;
  layout.forEach((p) => {
    d += ` C ${width / 2} ${p.cy - STEP * 0.55}, ${p.cx} ${p.cy - 120}, ${p.cx} ${p.cy}`;
  });

  const onScroll = useCallback(() => {
    const el = inner.current, p = c1.current;
    if (!el || !p) return;
    const L = p.getTotalLength();
    const r = el.getBoundingClientRect();
    const prog = Math.max(0, Math.min(1, (innerHeight * 0.7 - r.top) / el.offsetHeight));
    [c1.current, c2.current].forEach((x) => {
      if (!x) return;
      x.style.strokeDasharray = `${L}`;
      x.style.strokeDashoffset = `${L * (1 - prog)}`;
    });
    const pt = p.getPointAtLength(L * prog);
    if (head.current) {
      head.current.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
      head.current.style.opacity = prog > 0.002 && prog < 0.999 ? '1' : '0';
    }
    const reach = innerHeight * 0.75 - r.top;
    let n = -1;
    layout.forEach((it, i) => { if (it.y <= reach) n = i; });
    setReached(n);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width]);

  useLayoutEffect(() => {
    const el = inner.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    setWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let raf = 0;
    const tick = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(onScroll); };
    tick();
    addEventListener('scroll', tick, { passive: true });
    addEventListener('resize', tick);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', tick);
      removeEventListener('resize', tick);
    };
  }, [onScroll]);

  return (
    <div className="dn-tl dn-tl--page">
      <div className="dn-tl-inner" ref={inner} style={{ height }}>
        <div className="dn-tl-start">
          START <span>· 1965</span>
        </div>
        {width > 0 && (
          <svg className="dn-tl-svg" height={height} aria-hidden="true">
            <path className="dn-tl-ghost" d={d} />
            <path ref={c1} className="dn-tl-cable" d={d} />
            <path ref={c2} className="dn-tl-cable dn-tl-cable--core" d={d} />
            <g ref={head} className="dn-tl-head">
              <circle r="14" className="dn-tl-head-halo" />
              <circle r="4" className="dn-tl-head-core" />
            </g>
          </svg>
        )}
        {width > 0 &&
          works.map((w, i) => {
            const p = layout[i];
            const on = i <= reached;
            return (
              <div
                key={w.id}
                className={`dn-tl-item${on ? ' is-on' : ' is-dim'}`}
                style={{ left: p.x, top: p.y, width: itemW, ['--tilt' as string]: `${i % 2 ? 3 : -3}deg` }}
              >
                <span className={`dn-tl-year ${p.side < 0.5 ? 'is-right' : 'is-left'}`}>{w.year}</span>
                <PosterCard work={w} />
              </div>
            );
          })}
      </div>
    </div>
  );
}
