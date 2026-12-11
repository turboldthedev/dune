'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { SandField, useMagnetic, usePrefersReducedMotion } from './fx';

type InstallEvent = Event & { prompt: () => Promise<void> };

export function IntroGate() {
  const router = useRouter();
  const reduce = usePrefersReducedMotion();
  const wind = useRef(1);
  const [leaving, setLeaving] = useState(false);
  const [install, setInstall] = useState<InstallEvent | null>(null);
  const begin = useMagnetic<HTMLButtonElement>(0.25);

  // Pointer parallax: -0.5..0.5 on each axis, eased.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 18 });
  const sy = useSpring(my, { stiffness: 40, damping: 18 });
  const sunX = useTransform(sx, (v) => v * 80);
  const sunY = useTransform(sy, (v) => v * 50);
  const d1x = useTransform(sx, (v) => v * -20);
  const d2x = useTransform(sx, (v) => v * -45);
  const d3x = useTransform(sx, (v) => v * -80);
  const d3y = useTransform(sy, (v) => v * -10);
  const titleX = useTransform(sx, (v) => v * 16);
  const titleY = useTransform(sy, (v) => v * 10);

  useEffect(() => {
    router.prefetch('/saga');
    const onPrompt = (e: Event) => { e.preventDefault(); setInstall(e as InstallEvent); };
    addEventListener('beforeinstallprompt', onPrompt);
    return () => removeEventListener('beforeinstallprompt', onPrompt);
  }, [router]);

  function enter() {
    if (leaving) return;
    setLeaving(true);
    wind.current = 9;
    setTimeout(() => router.push('/saga'), reduce ? 0 : 1500);
  }

  return (
    <section
      className="dn-gate dn-gate--full"
      onPointerMove={(e) => {
        mx.set(e.clientX / innerWidth - 0.5);
        my.set(e.clientY / innerHeight - 0.5);
      }}
    >
      <motion.div className="dn-gate-sun" style={{ x: sunX, y: sunY }} animate={leaving ? { scale: 5, opacity: 0.85 } : { scale: [1, 1.06, 1] }} transition={leaving ? { duration: 1.4, ease: 'easeIn' } : { duration: 8, repeat: Infinity, ease: 'easeInOut' }} />
      <SandField windRef={wind} count={220} />
      <div className="dn-gate-dunes" aria-hidden="true">
        <motion.svg viewBox="0 0 1200 300" preserveAspectRatio="none" style={{ x: d1x }}>
          <path className="d1" d="M0 140 C 160 60 300 80 460 130 S 760 60 940 110 S 1140 90 1320 120 L1320 300 L0 300Z" />
        </motion.svg>
        <motion.svg viewBox="0 0 1200 300" preserveAspectRatio="none" style={{ x: d2x }}>
          <path className="d2" d="M0 200 C 200 140 360 150 540 200 S 880 150 1060 190 S 1220 170 1320 180 L1320 300 L0 300Z" />
        </motion.svg>
        <motion.svg viewBox="0 0 1200 300" preserveAspectRatio="none" style={{ x: d3x, y: d3y }}>
          <path className="d3" d="M0 260 C 260 230 520 250 760 262 S 1100 240 1320 250 L1320 300 L0 300Z" />
        </motion.svg>
      </div>

      <motion.div
        className="dn-gate-content"
        style={{ x: titleX, y: titleY }}
        animate={leaving ? { opacity: 0, scale: 1.08, filter: 'blur(6px)' } : { opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1.1, ease: 'easeIn' }}
      >
        <motion.p className="dn-eyebrow" initial={{ opacity: 0, letterSpacing: '0.8em' }} animate={{ opacity: 1, letterSpacing: '0.32em' }} transition={{ duration: 1.6, delay: 0.2 }}>
          Welcome to Arrakis
        </motion.p>
        <h1 className="dn-gate-title" aria-label="Dune">
          {'DUNE'.split('').map((ch, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              style={{ display: 'inline-block' }}
              initial={{ opacity: 0, y: 60, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.5 + i * 0.18, duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {ch}
            </motion.span>
          ))}
        </h1>
        <motion.p className="dn-quote" style={{ fontSize: 20 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1.2 }}>
          “Fear is the mind-killer.”<cite>Frank Herbert · Dune, 1965</cite>
        </motion.p>
        <motion.div className="dn-gate-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9, duration: 0.8 }}>
          <button ref={begin} className="dn-btn dn-btn--primary dn-btn--pulse" onClick={enter} autoFocus>
            {leaving ? 'Entering the archive…' : <>Begin <span aria-hidden="true">→</span></>}
          </button>
          <button
            className="dn-btn dn-btn--ghost"
            disabled={!install}
            title={install ? undefined : 'Open in a browser that supports installing apps'}
            onClick={async () => { await install?.prompt(); setInstall(null); }}
          >
            ⤓ Install app
          </button>
        </motion.div>
      </motion.div>

      <motion.div
        className="dn-gate-veil"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: leaving ? 1 : 0 }}
        transition={{ duration: 0.6, delay: leaving ? 0.9 : 0 }}
      />
      <p className="dn-footnote">Fan archive. Dune and related names belong to their rights holders.</p>
    </section>
  );
}
