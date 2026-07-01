export type Wave = 1 | 2 | 3;

export type GameStatus = "idle" | "playing" | "won" | "lost";

export interface GameCatalogEntry {
  id: string;
  slug: string;
  title: string;
  /** Short, brand-forward commodity name — this is the headline; `title` is the game name shown beneath it in italics. */
  commodity: string;
  sku: string;
  wave: Wave;
  /** Whether the cabinet is playable or shows as "Coming Soon". */
  available: boolean;
  tagline: string;
  mechanic: string;
  realTell: string;
  /** The bracketed category term slotted into the master WIN/LOSE copy template. */
  categoryLabel: string;
  winDetail: string;
  loseDetail: string;
  color: string;
  modes?: GameMode[];
}

export interface GameMode {
  id: string;
  label: string;
  commodity: string;
  categoryLabel: string;
  winDetail: string;
  loseDetail: string;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  region: string;
  gameId: string;
  gameTitle: string;
  score: number;
  accuracy: number;
  level: number;
  timestamp: number;
}

export interface PlayerProfile {
  name: string;
  region: string;
  clearedGameIds: string[];
  couponsClaimed: number;
}
