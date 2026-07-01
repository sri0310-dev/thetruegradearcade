import { LeaderboardEntry } from "./types";
import { readStorage, writeStorage } from "./storage";

const KEY = "tgc_arcade_leaderboard_v1";
const MAX_ENTRIES = 500;

export function getLeaderboard(): LeaderboardEntry[] {
  return readStorage<LeaderboardEntry[]>(KEY, []);
}

export function addLeaderboardEntry(entry: Omit<LeaderboardEntry, "id" | "timestamp">): LeaderboardEntry {
  const full: LeaderboardEntry = {
    ...entry,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    timestamp: Date.now(),
  };
  const all = getLeaderboard();
  all.push(full);
  all.sort((a, b) => b.score - a.score);
  writeStorage(KEY, all.slice(0, MAX_ENTRIES));
  return full;
}

export function getTopEntries(limit = 25, gameId?: string): LeaderboardEntry[] {
  const all = getLeaderboard();
  const filtered = gameId ? all.filter((e) => e.gameId === gameId) : all;
  return [...filtered].sort((a, b) => b.score - a.score).slice(0, limit);
}

export function getRegionTally(): Record<string, number> {
  const all = getLeaderboard();
  const tally: Record<string, number> = {};
  for (const entry of all) {
    tally[entry.region] = (tally[entry.region] ?? 0) + 1;
  }
  return tally;
}
