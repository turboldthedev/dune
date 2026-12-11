'use client';

import { createContext, useContext } from 'react';
import type { Work } from '@/lib/dune';

import type { Media } from '@/lib/tmdb';
export type { Media };

const Ctx = createContext<Record<string, Media>>({});

export function MediaProvider({ media, children }: { media: Record<string, Media>; children: React.ReactNode }) {
  return <Ctx.Provider value={media}>{children}</Ctx.Provider>;
}

export function useMedia(id?: string): Media {
  const all = useContext(Ctx);
  return (id && all[id]) || {};
}

/** Licensed art set on the work wins; otherwise TMDB; otherwise undefined (generated art). */
export function usePosterImage(w: Work): string | undefined {
  const m = useMedia(w.id);
  return w.image ?? m.poster;
}
