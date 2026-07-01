import { PlayerProfile } from "./types";
import { readStorage, writeStorage } from "./storage";
import { GAMES_CATALOG } from "./gamesCatalog";

const KEY = "tgc_arcade_profile_v1";

const EMPTY_PROFILE: PlayerProfile = {
  name: "",
  region: "",
  clearedGameIds: [],
  couponsClaimed: 0,
};

export function getProfile(): PlayerProfile {
  return readStorage<PlayerProfile>(KEY, EMPTY_PROFILE);
}

export function saveProfileIdentity(name: string, region: string): PlayerProfile {
  const profile = getProfile();
  const updated = { ...profile, name, region };
  writeStorage(KEY, updated);
  return updated;
}

export function markGameCleared(gameId: string): PlayerProfile {
  const profile = getProfile();
  const clearedGameIds = profile.clearedGameIds.includes(gameId)
    ? profile.clearedGameIds
    : [...profile.clearedGameIds, gameId];
  const updated = { ...profile, clearedGameIds, couponsClaimed: profile.couponsClaimed + 1 };
  writeStorage(KEY, updated);
  return updated;
}

const WAVE_1_IDS = GAMES_CATALOG.filter((g) => g.wave === 1).map((g) => g.id);

export function hasWave1Milestone(profile: PlayerProfile): boolean {
  return WAVE_1_IDS.every((id) => profile.clearedGameIds.includes(id));
}

export function wave1Progress(profile: PlayerProfile): { cleared: number; total: number } {
  return {
    cleared: WAVE_1_IDS.filter((id) => profile.clearedGameIds.includes(id)).length,
    total: WAVE_1_IDS.length,
  };
}
