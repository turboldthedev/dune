'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { glossary, type GlossaryTerm } from '@/lib/dune';
import { HeroTitle, Reveal } from './fx';

const cats = ['All', ...new Set(glossary.map((g) => g[1]))];

function Mark({ text, term }: { text: string; term: string }) {
  if (!term) return <>{text}</>;
  const i = text.toLowerCase().indexOf(term.toLowerCase());
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="dn-mark">{text.slice(i, i + term.length)}</mark>
      {text.slice(i + term.length)}
    </>
  );
}

function Term({ g, term }: { g: GlossaryTerm; term: string }) {
  const [open, setOpen] = useState(false);
  return (
    <details className="dn-term" open={open} onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}>
      <summary>
        <motion.i className="dn-term-plus" animate={{ rotate: open ? 45 : 0 }} aria-hidden="true">
          +
        </motion.i>
        <strong>
          <Mark text={g[0]} term={term} />
        </strong>
        <span>{g[1]}</span>
      </summary>
      <motion.p initial={false} animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }} transition={{ duration: 0.3 }}>
        <Mark text={g[2]} term={term} />
      </motion.p>
    </details>
  );
}

export function Glossary() {
  const [cat, setCat] = useState('All');
  const [term, setTerm] = useState('');
  const t = term.trim().toLowerCase();
  const rows = glossary.filter((g) => (cat === 'All' || g[1] === cat) && (g[0] + ' ' + g[2]).toLowerCase().includes(t));

  return (
    <section className="dn-page-pad">
      <Reveal>
        <p className="dn-eyebrow dn-eyebrow--spice">Terminology of the Imperium</p>
      </Reveal>
      <div style={{ margin: '8px 0 18px' }}>
        <HeroTitle first="The" second="Glossary" as="h2" size="clamp(32px, 4.4vw, 56px)" inline />
      </div>
      <Reveal delay={0.2}>
        <div className="dn-gloss-search-wrap">
          <input className="dn-gloss-search" value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search a term — spice, worm, voice…" aria-label="Search terms" />
          <span className="dn-gloss-count" aria-live="polite">
            {rows.length} / {glossary.length}
          </span>
        </div>
        <div className="dn-filter" style={{ padding: '12px 0 0' }} role="toolbar" aria-label="Filter by category">
          {cats.map((c) => (
            <motion.button key={c} className="dn-chip" aria-pressed={c === cat} onClick={() => setCat(c)} whileTap={{ scale: 0.94 }}>
              {c}
            </motion.button>
          ))}
        </div>
      </Reveal>
      <motion.div className="dn-gloss-list" layout>
        <AnimatePresence mode="popLayout">
          {rows.map((g, i) => (
            <motion.div
              key={g[0]}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0, transition: { delay: Math.min(i, 10) * 0.025 } }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
            >
              <Term g={g} term={t} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {rows.length === 0 && (
        <p className="dn-body" style={{ marginTop: 16 }}>
          No term matches. Try “spice”.
        </p>
      )}
    </section>
  );
}
