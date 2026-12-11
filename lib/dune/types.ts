export type WorkKind = 'book' | 'film' | 'series';

export interface Work {
  id: string;
  kind: WorkKind;
  title: string;
  subtitle?: string;
  year: number;
  date: string;
  creator: string;
  label: string;
  era: string;
  synopsis: string;
  figures: [string, string][];
  related: string[];
  tone: number;
  upcoming?: boolean;
  /** Licensed art only. When set it replaces the generated poster art inside the frame. */
  image?: string;
  /** The longer account for the detail sheet, in our own words. */
  story?: string;
  /** Short, checkable facts about the work's making and reception. */
  facts?: string[];
}

export type HouseSource = 'novels' | 'games' | 'unrecorded';

export interface House {
  id: string;
  name: string;
  short: string;
  /** Accent colour taken from the house's crest. */
  tint: string;
  /** What its crest shows, in words (used for screen readers and the panel). */
  blazon: string;
  source: HouseSource;
  seat?: string;
  leader?: string;
  creed?: string;
  knownFor?: string;
  about?: string;
  facts?: string[];
  works?: string[];
}

export interface World {
  id: string;
  name: string;
  alias: string;
  x: number;
  y: number;
  r: number;
  colors: [string, string, string];
  rule: string;
  about: string;
  image?: string;
  surface?: WorldSurface;
  system?: string;
  terrain?: string;
  climate?: string;
  peoples?: string;
  knownFor?: string;
  places?: string[];
  story?: string;
  facts?: string[];
  works?: string[];
  moons?: number;
}

export type WorldSurface = 'desert' | 'ocean' | 'industrial' | 'garden' | 'barren' | 'temperate' | 'machine' | 'jungle';

export interface ChronicleStep {
  n: string;
  era: string;
  title: string;
  work: string;
  text: string;
}

export type GlossaryTerm = [term: string, category: string, definition: string];

export interface QuizLevel {
  id: string;
  name: string;
  sub: string;
  color: string;
  text: string;
  questions: QuizQuestion[];
}

export interface QuizQuestion {
  q: string;
  a: string[];
  c: number;
}
