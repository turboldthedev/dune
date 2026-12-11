'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { sectionBadges } from '@/lib/dune';

const tabs = [
  { href: '/saga', key: 'saga', label: 'Saga' },
  { href: '/houses', key: 'houses', label: 'Houses' },
  { href: '/worlds', key: 'worlds', label: 'Worlds' },
  { href: '/messiah', key: 'messiah', label: 'Messiah' },
  { href: '/trial', key: 'trial', label: 'Trial' },
];

export function AppHeader() {
  const path = usePathname();
  const section = path.split('/')[1] || '';
  const isSaga = section === 'saga';
  const isTimeline = path.startsWith('/saga/timeline');
  const badge = sectionBadges[section] ?? '';

  return (
    <motion.header
      className="dn-header"
      initial={{ y: -56, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <div className="dn-header-left">
        <Link href="/" className="dn-back" aria-label="Back to the gate">
          ←
        </Link>
        <nav className="dn-nav" aria-label="Sections">
          {tabs.map((t) => {
            const on = section === t.key;
            return (
              <Link key={t.key} href={t.href} aria-current={on ? 'page' : undefined} className="dn-nav-link">
                {t.label}
                {on && <motion.span layoutId="dn-tab" className="dn-tab-bar" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              </Link>
            );
          })}
        </nav>
      </div>
      <Link href="/" className="dn-wordmark" aria-label="Dune Archive, home">
        DUNE
      </Link>
      <div className="dn-header-right">
        <span className="dn-count-badge" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={badge}
              style={{ display: 'inline-block' }}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {badge}
            </motion.span>
          </AnimatePresence>
        </span>
        {isSaga && (
          <span className="dn-seg">
            <Link href="/saga" aria-pressed={!isTimeline} role="button" className="dn-seg-link">
              {!isTimeline && <motion.span layoutId="dn-seg" className="dn-seg-fill" />}
              <span>▦ Grid</span>
            </Link>
            <Link href="/saga/timeline" aria-pressed={isTimeline} role="button" className="dn-seg-link">
              {isTimeline && <motion.span layoutId="dn-seg" className="dn-seg-fill" />}
              <span>⌇ Timeline</span>
            </Link>
          </span>
        )}
        <ThemeToggle />
      </div>
    </motion.header>
  );
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<'night' | 'day'>('night');
  useEffect(() => {
    setTheme((document.documentElement.dataset.theme as 'night' | 'day') || 'night');
  }, []);
  function flip() {
    const next = theme === 'night' ? 'day' : 'night';
    const apply = () => {
      document.documentElement.dataset.theme = next;
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'night' ? '#0b0805' : '#efe3cc');
      try { localStorage.setItem('dn-theme', next); } catch {}
      setTheme(next);
    };
    const d = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (d.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) d.startViewTransition(apply);
    else apply();
  }
  return (
    <button className="dn-btn dn-btn--ghost dn-theme" onClick={flip} aria-label={`Switch to ${theme === 'night' ? 'Arrakis Day' : 'Arrakis Night'}`}>
      {theme === 'night' ? 'Day' : 'Night'}
    </button>
  );
}

export function Footer({ tmdb = false }: { tmdb?: boolean }) {
  return (
    <footer className="dn-footer">
      <span className="dn-wordmark dn-wordmark--sm">DUNE</span>
      <div className="dn-footer-text">
        <p>Fan archive. Dune and related names belong to their rights holders.</p>
        <p>
          Book covers from <a href="https://openlibrary.org" target="_blank" rel="noreferrer">Open Library</a>.
          {tmdb && (
            <>
              {' '}Film and series images from <a href="https://www.themoviedb.org" target="_blank" rel="noreferrer">TMDB</a>. This product uses the TMDB API but is not endorsed or certified by TMDB.
            </>
          )}
        </p>
      </div>
    </footer>
  );
}
