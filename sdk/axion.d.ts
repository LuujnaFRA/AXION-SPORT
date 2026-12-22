export declare const SITE: string;
export declare const LANGUAGES: readonly ['fr', 'en', 'es', 'pt', 'de', 'it'];
export declare const CARD_KINDS: readonly ['match', 'avant', 'jour', 'equipe', 'competition', 'confrontation', 'domination', 'direct'];

export type Language = 'fr' | 'en' | 'es' | 'pt' | 'de' | 'it';
export type CardKind = 'match' | 'avant' | 'jour' | 'equipe' | 'competition' | 'confrontation' | 'domination' | 'direct';

export interface Match {
  competition: string;
  home: string;
  away: string;
  /** Heure de Paris, « AAAA-MM-JJ HH:MM ». */
  kickoff_paris: string;
  state: 'à venir' | 'en cours' | 'terminé' | (string & {});
  minute?: number;
  score?: string;
  page?: string;
}
export interface MatchList { day: string; timezone: string; count: number; matches: Match[]; note?: string }

export interface FinishedMatch { slug: string; date: string; competition: string; match: string; score: string; page: string }
export interface FinishedMatchList { query: string; count: number; matches: FinishedMatch[] }

export interface TeamPressure {
  team: string;
  average_pressure: number;
  max_pressure: number;
  minutes_clearly_dominating: number;
  longest_domination: { from: number; to: number; minutes: number } | null;
}
export interface MatchPressure {
  match: string;
  competition: string;
  date: string;
  score: string;
  goals: { minute: number; team: string; player: string }[];
  red_cards: { minute: number; team: string }[];
  minutes_measured: number;
  pressure: { home: TeamPressure; away: TeamPressure };
  pressure_scale: string;
  page: string;
  source: string;
}

export declare class AxionError extends Error { code?: number; constructor(message: string, code?: number) }

export declare function slugOf(match: string): string;

export declare class Axion {
  constructor(options?: { site?: string; timeout?: number; fetch?: typeof fetch });
  call<T = unknown>(tool: string, args?: Record<string, unknown>): Promise<T>;
  matches(options?: { day?: 'today' | 'tomorrow'; team?: string; competition?: string; liveOnly?: boolean; limit?: number }): Promise<MatchList>;
  search(team: string, options?: { limit?: number }): Promise<FinishedMatchList>;
  pressure(match: string): Promise<MatchPressure>;
  info(): Promise<Record<string, unknown>>;
  cardUrl(kind: CardKind, page?: string, options?: { lang?: Language; format?: 'svg' | 'jpg'; dark?: boolean; still?: boolean }): string;
  widgetUrl(options?: { match?: string | number; team?: string; theme?: 'sombre' | 'clair' | 'transparent'; lang?: 'fr' | 'en' }): string;
}
export default Axion;
