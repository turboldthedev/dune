import { works } from './works';
import { houses } from './houses';
import { worlds } from './worlds';
import { chronicle } from './chronicle';
import { glossary } from './glossary';
import { quiz } from './quiz';
import { notes } from './notes';
import { worldNotes } from './world-notes';
import type { Work, World } from './types';

export * from './types';
for (const w of works) Object.assign(w, notes[w.id] ?? {});
for (const w of worlds) Object.assign(w, worldNotes[w.id] ?? {});

export { works, houses, worlds, chronicle, glossary, quiz };

export const premiere = '2026-12-18T00:00:00';

export function byId<T extends { id: string }>(list: T[], id: string): T | undefined {
  return list.find((x) => x.id === id);
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

export function fullTitle(w: Work, sep = ': '): string {
  return w.title + (w.subtitle ? sep + w.subtitle : '');
}

export function orb(world: World): string {
  const c = world.colors;
  return `radial-gradient(circle at 32% 30%, ${c[0]} 0%, ${c[1]} 48%, ${c[2]} 100%)`;
}

/** Sky band tones for generated poster art (from the design system). */
export const tones: [string, string, string][] = [
  ['#2a1608', '#8a4a18', '#e6a14e'],
  ['#120b06', '#5a3416', '#c98a3e'],
  ['#1b0f08', '#a0521c', '#f2b866'],
  ['#0a0c12', '#2b3c52', '#c7a36a'],
  ['#1a0806', '#7a2a12', '#e0763a'],
  ['#0d0a10', '#3a2a3e', '#b9926a'],
];

export const kindLabel = { book: 'Novels', film: 'Films', series: 'Series' } as const;
export const kindDot = { book: 'var(--gold)', film: 'var(--spice)', series: 'var(--ibad)' } as const;

export const sectionBadges: Record<string, string> = {
  saga: `${works.length} WORKS`,
  houses: `${houses.length} HOUSES`,
  worlds: `${worlds.length} WORLDS`,
  messiah: 'DEC 18 · 2026',
  trial: `${quiz.levels.length} TRIALS`,
};
