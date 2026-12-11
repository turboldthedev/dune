import 'server-only';

/**
 * TMDB media for the films and series. Server-only: the key never reaches the browser.
 * Posters are the official English one-sheets with the title (site owner's choice);
 * backdrops stay textless so they sit cleanly behind page headings.
 *
 * This product uses the TMDB API but is not endorsed or certified by TMDB.
 */

export interface Media {
  poster?: string;
  backdrop?: string;
  /** Actor name → profile photo URL. */
  cast?: Record<string, string>;
  info?: MediaInfo;
}
export interface MediaInfo {
  runtime?: number;
  genres?: string[];
  rating?: number;
  votes?: number;
  budget?: number;
  revenue?: number;
  seasons?: number;
  episodes?: number;
  network?: string;
  /** [role, names] in display order. */
  crew?: [string, string[]][];
  /** YouTube video key of the official trailer. */
  trailer?: string;
}
export type MediaMap = Record<string, Media>;

const IMG = 'https://image.tmdb.org/t/p/';
const API = 'https://api.themoviedb.org/3';
const DAY = 60 * 60 * 24;

type Lookup = { type: 'movie' | 'tv'; query: string; year: number; season?: number };

/** Which TMDB title each work in the archive maps to. */
const lookups: Record<string, Lookup> = {
  'dune-1984': { type: 'movie', query: 'Dune', year: 1984 },
  'dune-2021': { type: 'movie', query: 'Dune', year: 2021 },
  'dune-part-two-2024': { type: 'movie', query: 'Dune: Part Two', year: 2024 },
  'dune-part-three-2026': { type: 'movie', query: 'Dune: Part Three', year: 2026 },
  'miniseries-2000': { type: 'tv', query: "Frank Herbert's Dune", year: 2000 },
  'children-2003': { type: 'tv', query: "Frank Herbert's Children of Dune", year: 2003 },
  'prophecy-2024': { type: 'tv', query: 'Dune: Prophecy', year: 2024 },
  'prophecy-s2': { type: 'tv', query: 'Dune: Prophecy', year: 2024, season: 2 },
};

interface Img { file_path: string; vote_average: number; width: number; iso_639_1: string | null }
interface Person { name: string; profile_path: string | null }
interface Crew { name: string; job?: string; jobs?: { job: string }[] }
interface Video { key: string; site: string; type: string; official: boolean; published_at: string }

const ROLES: [string, string[]][] = [
  ['Director', ['Director']],
  ['Screenplay', ['Screenplay', 'Writer', 'Teleplay']],
  ['Music', ['Original Music Composer', 'Music']],
  ['Cinematography', ['Director of Photography']],
  ['Producers', ['Producer']],
];

function crewFrom(list: Crew[], createdBy: string[] = []): [string, string[]][] {
  const out: [string, string[]][] = [];
  if (createdBy.length) out.push(['Created by', createdBy]);
  for (const [role, jobs] of ROLES) {
    const names = [...new Set(list.filter((c) => (c.job ? jobs.includes(c.job) : c.jobs?.some((j) => jobs.includes(j.job)))).map((c) => c.name))];
    if (names.length) out.push([role, names.slice(0, role === 'Producers' ? 3 : 4)]);
  }
  return out;
}

function trailerFrom(videos: Video[] = []): string | undefined {
  const yt = videos.filter((v) => v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser'));
  yt.sort((a, b) => Number(b.type === 'Trailer') - Number(a.type === 'Trailer') || Number(b.official) - Number(a.official) || b.published_at.localeCompare(a.published_at));
  return yt[0]?.key;
}

async function tmdb<T>(path: string, params: Record<string, string> = {}): Promise<T | null> {
  const key = process.env.TMDB_API_KEY?.trim();
  if (!key) return null;
  // Accept either a v3 API key or a v4 read access token (a JWT, starts with "eyJ").
  const bearer = key.startsWith('eyJ');
  const qs = new URLSearchParams({ ...params, ...(bearer ? {} : { api_key: key }) });
  try {
    const res = await fetch(`${API}${path}?${qs}`, {
      headers: bearer ? { Authorization: `Bearer ${key}`, accept: 'application/json' } : { accept: 'application/json' },
      next: { revalidate: DAY },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

const best = (list: Img[] | undefined, lang: string | null = null) => [...(list ?? [])].filter((i) => i.iso_639_1 === lang).sort((a, b) => b.vote_average - a.vote_average || b.width - a.width)[0];

async function load(l: Lookup): Promise<Media | null> {
  const search = await tmdb<{ results: { id: number }[] }>(`/search/${l.type}`, {
    query: l.query,
    ...(l.type === 'movie' ? { year: String(l.year) } : { first_air_date_year: String(l.year) }),
  });
  const id = search?.results?.[0]?.id;
  if (!id) return null;

  const credits = l.type === 'movie' ? 'credits' : 'aggregate_credits';
  const detail = await tmdb<{
    images?: { posters?: Img[]; backdrops?: Img[] };
    credits?: { cast: Person[]; crew: Crew[] };
    aggregate_credits?: { cast: Person[]; crew: Crew[] };
    videos?: { results: Video[] };
    runtime?: number;
    episode_run_time?: number[];
    genres?: { name: string }[];
    vote_average?: number;
    vote_count?: number;
    budget?: number;
    revenue?: number;
    number_of_seasons?: number;
    number_of_episodes?: number;
    networks?: { name: string }[];
    created_by?: { name: string }[];
  }>(`/${l.type}/${id}`, { append_to_response: `images,videos,${credits}`, include_image_language: 'en,null' });
  if (!detail) return null;

  let posters = detail.images?.posters;
  let seasonEpisodes: number | undefined;
  let seasonTrailer: string | undefined;
  if (l.season) {
    const s = await tmdb<{ images?: { posters?: Img[] }; episodes?: unknown[]; videos?: { results: Video[] } }>(`/tv/${id}/season/${l.season}`, { append_to_response: 'images,videos', include_image_language: 'en,null' });
    if (s?.images?.posters?.length) posters = s.images.posters;
    seasonEpisodes = s?.episodes?.length || undefined;
    seasonTrailer = trailerFrom(s?.videos?.results);
  }
  const team = detail.credits ?? detail.aggregate_credits;
  const info: MediaInfo = {
    runtime: detail.runtime || detail.episode_run_time?.[0] || undefined,
    genres: detail.genres?.map((g) => g.name).slice(0, 4),
    rating: detail.vote_count && detail.vote_count >= 20 ? Math.round((detail.vote_average ?? 0) * 10) / 10 : undefined,
    votes: detail.vote_count || undefined,
    budget: detail.budget || undefined,
    revenue: detail.revenue || undefined,
    seasons: l.season ? undefined : detail.number_of_seasons,
    episodes: l.season ? seasonEpisodes : detail.number_of_episodes,
    network: detail.networks?.[0]?.name,
    crew: crewFrom(team?.crew ?? [], detail.created_by?.map((c) => c.name)),
    trailer: l.season ? seasonTrailer : trailerFrom(detail.videos?.results),
  };

  // English poster with the title first; a textless one if none exists.
  const poster = best(posters, 'en') ?? best(posters);
  const backdrop = best(detail.images?.backdrops);
  const cast: Record<string, string> = {};
  for (const p of (detail.credits ?? detail.aggregate_credits)?.cast.slice(0, 60) ?? []) {
    if (p.profile_path && !cast[p.name]) cast[p.name] = `${IMG}w185${p.profile_path}`;
  }

  return {
    // A backdrop, cropped by the frame, stands in when no poster exists at all.
    poster: poster ? `${IMG}w500${poster.file_path}` : backdrop ? `${IMG}w780${backdrop.file_path}` : undefined,
    backdrop: backdrop ? `${IMG}w1280${backdrop.file_path}` : undefined,
    cast,
    info,
  };
}

export const hasTmdb = () => !!process.env.TMDB_API_KEY?.trim();

export async function getMedia(): Promise<MediaMap> {
  if (!hasTmdb()) return {};
  const entries = await Promise.all(Object.entries(lookups).map(async ([wid, l]) => [wid, await load(l)] as const));
  const out: MediaMap = {};
  for (const [wid, m] of entries) if (m) out[wid] = m;
  return out;
}
