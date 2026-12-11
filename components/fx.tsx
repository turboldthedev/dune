'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, type Variants } from 'framer-motion';

export function usePrefersReducedMotion() {
  return useReducedMotion() ?? false;
}

/* ------------------------------------------------------------------ */
/* Sand field: grains blow left to right and scatter around the cursor */
/* ------------------------------------------------------------------ */

interface Grain { x: number; y: number; v: number; s: number; a: number; dx: number; dy: number }

export function SandField({
  count = 140,
  className = 'dn-sandfield',
  windRef,
  interactive = true,
}: {
  count?: number;
  className?: string;
  windRef?: React.RefObject<number>;
  interactive?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    let W = 0, H = 0, raf = 0, running = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };
    let col = '#c9a56b';
    const readColor = () => {
      col = getComputedStyle(document.documentElement).getPropertyValue('--sand').trim() || col;
    };
    readColor();
    const size = () => {
      W = cv.offsetWidth;
      H = cv.offsetHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    const grains: Grain[] = Array.from({ length: count }, () => ({
      x: Math.random() * W, y: Math.random() * H, v: 0.4 + Math.random() * 1.6,
      s: Math.random() * 1.6 + 0.3, a: Math.random() * 0.6 + 0.2, dx: 0, dy: 0,
    }));
    let wind = 1;

    const tick = () => {
      if (!running) return;
      const target = windRef?.current ?? 1;
      wind += (target - wind) * 0.06;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = col;
      for (const g of grains) {
        g.x += g.v * wind;
        g.y += Math.sin((g.x + g.v * 40) / 60) * 0.3;
        if (interactive) {
          const ddx = g.x - mouse.x, ddy = g.y - mouse.y;
          const d2 = ddx * ddx + ddy * ddy;
          if (d2 < 14400) {
            const f = (1 - Math.sqrt(d2) / 120) * 2.4;
            const d = Math.sqrt(d2) || 1;
            g.dx += (ddx / d) * f;
            g.dy += (ddy / d) * f;
          }
          g.dx *= 0.9;
          g.dy *= 0.9;
          g.x += g.dx;
          g.y += g.dy;
        }
        if (g.x > W + 4) { g.x = -4; g.y = Math.random() * H; }
        if (g.x < -8) g.x = W;
        if (g.y < -4) g.y = H;
        if (g.y > H + 4) g.y = 0;
        ctx.globalAlpha = g.a;
        const stretch = Math.min(6, wind) ;
        ctx.fillRect(g.x, g.y, g.s * 2.2 * stretch, g.s);
      }
      ctx.globalAlpha = 1;
      if (!reduce) raf = requestAnimationFrame(tick);
    };
    tick();

    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => { mouse.x = mouse.y = -9999; };
    const obs = new MutationObserver(readColor);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const onVis = () => {
      cancelAnimationFrame(raf);
      running = !document.hidden;
      if (running && !reduce) tick();
    };
    addEventListener('resize', size);
    addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      obs.disconnect();
      removeEventListener('resize', size);
      removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [count, interactive, reduce, windRef]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}

/* ---------------------------------------------- */
/* Cursor: a spice ring that trails the pointer   */
/* ---------------------------------------------- */

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(!reduce && matchMedia('(hover: hover) and (pointer: fine)').matches);
  }, [reduce]);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add('has-cursor');
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as HTMLElement | null;
      const hot = !!t?.closest('button, a, summary, input, [role="button"]');
      ring.current?.classList.toggle('is-hot', hot);
      document.documentElement.classList.remove('cursor-out');
    };
    const onDown = () => ring.current?.classList.add('is-down');
    const onUp = () => ring.current?.classList.remove('is-down');
    const onOut = () => document.documentElement.classList.add('cursor-out');
    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`;
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    addEventListener('pointermove', onMove, { passive: true });
    addEventListener('pointerdown', onDown);
    addEventListener('pointerup', onUp);
    document.addEventListener('pointerleave', onOut);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('has-cursor');
      removeEventListener('pointermove', onMove);
      removeEventListener('pointerdown', onDown);
      removeEventListener('pointerup', onUp);
      document.removeEventListener('pointerleave', onOut);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div ref={ring} className="dn-cursor-ring" aria-hidden="true" />
      <div ref={dot} className="dn-cursor-dot" aria-hidden="true" />
    </>
  );
}

/* --------------------------------- */
/* Scroll progress: a spice hairline  */
/* --------------------------------- */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.3 });
  return <motion.div className="dn-scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

/* ------------------------------------------------ */
/* Reveal: rise into place once it enters the view  */
/* ------------------------------------------------ */

export const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] } },
};

export const stagger = (gap = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

export function Reveal({
  children,
  delay = 0,
  className,
  style,
  as = 'div',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
  as?: 'div' | 'section' | 'p' | 'header';
}) {
  const M = motion[as];
  return (
    <M
      className={className}
      style={style}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      variants={{
        hidden: rise.hidden,
        show: { ...(rise.show as object), transition: { duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] } },
      }}
    >
      {children}
    </M>
  );
}

/* ---------------------------------------------------------- */
/* Hero title: two stacked words, letters rise one at a time  */
/* ---------------------------------------------------------- */

export function HeroTitle({
  first,
  second,
  size = 'clamp(44px, 7vw, 88px)',
  as = 'h1',
  inline = false,
}: {
  first: string;
  second: string;
  size?: string;
  as?: 'h1' | 'h2';
  inline?: boolean;
}) {
  const Tag = as;
  const letters = (phrase: string, base: number) => {
    let n = 0;
    return phrase.split(' ').map((word, wi) => (
      <span key={wi}>
        {wi > 0 && ' '}
        <span className="dn-wordgrp">
          {word.split('').map((ch, i) => {
            const delay = base + n++ * 0.035;
            return (
              <motion.span
                key={i}
                className="dn-letter"
                variants={{
                  hidden: { y: '110%', opacity: 0 },
                  show: { y: '0%', opacity: 1, transition: { delay, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] } },
                }}
              >
                {ch}
              </motion.span>
            );
          })}
        </span>
      </span>
    ));
  };
  return (
    <motion.div initial="hidden" whileInView="show" viewport={{ once: true }}>
      <Tag className="dn-hero-title" style={{ fontSize: size }} aria-label={`${first} ${second}`}>
        <span className="dn-word" aria-hidden="true">{letters(first, 0)}</span>
        {inline ? ' ' : null}
        <span className={inline ? 'dn-word dn-accent-inline' : 'dn-word dn-accent'} aria-hidden="true">
          {letters(second, first.length * 0.035 + 0.1)}
        </span>
      </Tag>
    </motion.div>
  );
}

/* ------------------------------------------------------ */
/* Magnetic: element leans toward the cursor when near    */
/* ------------------------------------------------------ */

export function useMagnetic<T extends HTMLElement>(strength = 0.3) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia('(hover: hover)').matches) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      el.style.translate = `${x * strength}px ${y * strength}px`;
    };
    const onLeave = () => { el.style.translate = '0px 0px'; };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [strength]);
  return ref;
}
