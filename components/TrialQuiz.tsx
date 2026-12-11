'use client';

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from 'framer-motion';
import { quiz } from '@/lib/dune';
import { HeroTitle, Reveal } from './fx';

const L = quiz.levels;
const KEY = 'dn-trial';
const OLD_KEY = 'dn-trial-best';

type Saved = { best: number[]; cleared: number };

function load(): Saved {
  const empty: Saved = { best: L.map(() => 0), cleared: 0 };
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const v = JSON.parse(raw) as Partial<Saved>;
      return { best: L.map((_, k) => Number(v.best?.[k]) || 0), cleared: Math.min(L.length, Number(v.cleared) || 0) };
    }
    const old = Number(localStorage.getItem(OLD_KEY)) || 0;
    if (old > 0) return { best: L.map((_, k) => (k === 0 ? old : 0)), cleared: 1 };
  } catch {}
  return empty;
}

function verdictFor(score: number, total: number) {
  if (score === total) return 'Kwisatz Haderach material.';
  if (score >= 6) return 'The Fremen would take you in.';
  if (score >= 4) return 'You survived the desert. Barely.';
  return 'The worm found you.';
}

function CountUp({ to }: { to: number }) {
  const mv = useMotionValue(0);
  const text = useTransform(mv, (x) => Math.round(x).toString());
  useEffect(() => {
    const c = animate(mv, to, { duration: 1.2, ease: 'easeOut' });
    return () => c.stop();
  }, [mv, to]);
  return <motion.span className="numeral" style={{ color: 'var(--gold)' }}>{text}</motion.span>;
}

export function TrialQuiz() {
  const [lvl, setLvl] = useState(0);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [pick, setPick] = useState<number | undefined>();
  const [saved, setSaved] = useState<Saved>({ best: L.map(() => 0), cleared: 0 });
  const [peek, setPeek] = useState<number | undefined>();

  useEffect(() => { setSaved(load()); }, []);

  const Q = L[lvl].questions;
  const isOpen = (k: number) => k <= saved.cleared;
  const hasNext = lvl + 1 < L.length;
  const done = i >= Q.length;
  const answered = pick !== undefined;
  const progress = done ? 100 : ((i + (answered ? 1 : 0)) / Q.length) * 100;

  const start = useCallback((k: number) => {
    setPeek(undefined); setLvl(k); setI(0); setScore(0); setPick(undefined);
  }, []);
  const restart = useCallback(() => start(lvl), [start, lvl]);

  const choose = useCallback((k: number) => {
    if (peek !== undefined || done || pick !== undefined) return;
    setPick(k);
    if (k === Q[i].c) setScore((s) => s + 1);
  }, [peek, done, pick, i, Q]);

  const next = useCallback(() => {
    if (pick === undefined) return;
    const ni = i + 1;
    setPick(undefined);
    setI(ni);
    if (ni >= Q.length) {
      setSaved((sv) => {
        const nv: Saved = {
          best: sv.best.map((b, k) => (k === lvl ? Math.max(b, score) : b)),
          cleared: Math.max(sv.cleared, lvl + 1),
        };
        try { localStorage.setItem(KEY, JSON.stringify(nv)); } catch {}
        return nv;
      });
    }
  }, [pick, i, score, Q, lvl]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = 'abcd'.indexOf(e.key.toLowerCase());
      if (k >= 0 && peek === undefined && !done && pick === undefined) { choose(k); return; }
      if (e.key === 'Enter' && peek === undefined) {
        if (e.target instanceof HTMLButtonElement) return;
        if (done) { e.preventDefault(); if (hasNext) start(lvl + 1); else restart(); }
        else if (pick !== undefined) { e.preventDefault(); next(); }
      }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [choose, next, restart, start, lvl, hasNext, done, pick, peek]);

  const it = Q[Math.min(i, Q.length - 1)];

  return (
    <section className="dn-page-pad">
      <div className="dn-trial-hero">
        <div>
          <Reveal>
            <p className="dn-eyebrow dn-eyebrow--spice">Four levels · eight questions a set</p>
          </Reveal>
          <HeroTitle first="The" second="Trial" />
        </div>
        <Reveal delay={0.3}>
          <p className="dn-body" style={{ maxWidth: 560 }}>
            How well do you know the desert? Each set is eight questions with four answers. Your score and the right answers come at the end. Keys A to D answer, Enter moves on.
          </p>
        </Reveal>
      </div>

      <motion.div className="dn-levels" initial="hidden" whileInView="show" viewport={{ once: true }} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}>
        {L.map((l, k) => (
          <motion.button
            key={l.id}
            className={`dn-level${isOpen(k) ? '' : ' is-locked'}${k < saved.cleared ? ' is-cleared' : ''}`}
            aria-pressed={peek === undefined ? k === lvl : k === peek}
            onClick={() => { if (isOpen(k)) start(k); else setPeek(k); }}
            style={{ ['--lvl' as string]: `var(--${l.color})` }}
            variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.97 }}
          >
            <div className="dn-level-bars">
              {[0, 1, 2, 3].map((b) => (
                <span key={b} className={b <= k ? 'on' : ''} />
              ))}
            </div>
            <h3>{l.name}</h3>
            <p>{l.sub}</p>
            <div className="dn-level-foot">
              <span className="dn-poster-meta">
                {isOpen(k) ? `${k < saved.cleared ? 'Cleared · ' : ''}${saved.best[k]} / ${l.questions.length} best` : `Locked until ${L[k - 1].name}`}
              </span>
              <div className="dn-progress">
                <i style={{ ['--p' as string]: k === lvl && peek === undefined ? `${progress}%` : k < saved.cleared ? '100%' : '0%' }} />
              </div>
            </div>
          </motion.button>
        ))}
      </motion.div>

      <div className="dn-qcard" style={{ marginTop: 20 }}>
        <AnimatePresence mode="wait">
          {peek !== undefined ? (
            <motion.div key={`locked-${peek}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
              <p className="dn-eyebrow">
                {L[peek].name} · {L[peek].sub} · locked
              </p>
              <p className="dn-body" style={{ marginTop: 8 }}>
                {L[peek].text} Finish the {L[peek - 1].name} set to open it.
              </p>
              <button className="dn-btn dn-btn--ghost" style={{ marginTop: 16 }} onClick={() => start(saved.cleared >= L.length ? 0 : saved.cleared)}>
                ← Back to {L[Math.min(saved.cleared, L.length - 1)].name}
              </button>
            </motion.div>
          ) : done ? (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
              <p className="dn-eyebrow dn-eyebrow--spice">{L[lvl].name} · complete</p>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 8 }}>
                <CountUp to={score} />
                <span className="dn-poster-meta">/ {Q.length}</span>
              </div>
              <motion.p className="dn-quote" style={{ fontSize: 20, marginTop: 8 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.8 }}>
                {verdictFor(score, Q.length)}
              </motion.p>
              {hasNext ? (
                <motion.p className="dn-body" style={{ marginTop: 10 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>
                  {L[lvl + 1].name} is open: {L[lvl + 1].text.toLowerCase()}
                </motion.p>
              ) : (
                <motion.p className="dn-body" style={{ marginTop: 10 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>
                  Every trial is behind you.
                </motion.p>
              )}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
                {hasNext && (
                  <button className="dn-btn dn-btn--primary" onClick={() => start(lvl + 1)} autoFocus>
                    Next level: {L[lvl + 1].name} →
                  </button>
                )}
                <button className={`dn-btn ${hasNext ? 'dn-btn--ghost' : 'dn-btn--primary'}`} onClick={restart}>
                  Try again
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div key={`q-${lvl}-${i}`} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3, ease: 'easeOut' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <p className="dn-eyebrow">
                  {L[lvl].name} · Question {i + 1} / {Q.length}
                </p>
                <motion.p key={score} className="dn-eyebrow" style={{ color: 'var(--gold)' }} initial={{ scale: 1.6 }} animate={{ scale: 1 }}>
                  ★ {score}
                </motion.p>
              </div>
              <div className="dn-progress">
                <i style={{ ['--p' as string]: `${progress}%` }} />
              </div>
              <h3 className="dn-q">{it.q}</h3>
              <div className="dn-qopts">
                {it.a.map((a, k) => {
                  let cls = '', v = '';
                  if (answered) {
                    if (k === it.c) { cls = 'is-right'; v = 'CORRECT'; }
                    else if (k === pick) { cls = 'is-wrong'; v = 'WRONG'; }
                  }
                  return (
                    <motion.button
                      key={k}
                      className={`dn-qopt ${cls}`}
                      disabled={answered}
                      onClick={() => choose(k)}
                      initial={{ opacity: 0, y: 12 }}
                      animate={cls === 'is-wrong' ? { opacity: 1, y: 0, x: [0, -8, 8, -6, 6, 0] } : cls === 'is-right' ? { opacity: 1, y: 0, scale: [1, 1.03, 1] } : { opacity: answered ? 0.55 : 1, y: 0 }}
                      transition={{ delay: answered ? 0 : 0.1 + k * 0.06, duration: answered ? 0.45 : 0.3 }}
                    >
                      <kbd>{'ABCD'[k]}</kbd>
                      {a}
                      <span className="dn-verdict">{v}</span>
                    </motion.button>
                  );
                })}
              </div>
              <AnimatePresence>
                {answered && (
                  <motion.div style={{ marginTop: 16, textAlign: 'right' }} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                    <button className="dn-btn dn-btn--primary" onClick={next} autoFocus>
                      {i === Q.length - 1 ? 'See score' : 'Next'} →
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
