"use client";

import { createContext, useCallback, useContext, useMemo, useReducer, ReactNode } from "react";
import { GameStatus } from "./types";

export const LEVEL_CAP = 6;
export const POINTS_PER_LEVEL = 65;
export const WIN_THRESHOLD = 400;
export const BASE_LIVES = 3;
/** Spawn/refresh interval shrinks by this factor per level (~20% tighter each level). */
const SPAWN_TIGHTENING_PER_LEVEL = 0.8;

interface EngineState {
  score: number;
  lives: number;
  hits: number;
  misses: number;
  status: GameStatus;
  shakeToken: number;
}

type EngineAction =
  | { type: "START" }
  | { type: "RESET" }
  | { type: "HIT"; points: number }
  | { type: "MISS" };

function initialState(): EngineState {
  return { score: 0, lives: BASE_LIVES, hits: 0, misses: 0, status: "idle", shakeToken: 0 };
}

function reducer(state: EngineState, action: EngineAction): EngineState {
  switch (action.type) {
    case "START":
      return { ...initialState(), status: "playing" };
    case "RESET":
      return initialState();
    case "HIT": {
      if (state.status !== "playing") return state;
      const score = state.score + action.points;
      const hits = state.hits + 1;
      const won = score >= WIN_THRESHOLD;
      return { ...state, score, hits, status: won ? "won" : state.status };
    }
    case "MISS": {
      if (state.status !== "playing") return state;
      const lives = state.lives - 1;
      const misses = state.misses + 1;
      const lost = lives <= 0;
      return { ...state, lives, misses, shakeToken: state.shakeToken + 1, status: lost ? "lost" : state.status };
    }
    default:
      return state;
  }
}

export interface GameEngine {
  score: number;
  lives: number;
  hits: number;
  misses: number;
  status: GameStatus;
  shakeToken: number;
  level: number;
  speedMultiplier: number;
  spawnIntervalMs: number;
  accuracy: number;
  baseSpawnIntervalMs: number;
  start: () => void;
  reset: () => void;
  registerHit: (points?: number) => void;
  registerMiss: () => void;
}

const GameEngineContext = createContext<GameEngine | null>(null);

export function GameEngineProvider({
  baseSpawnIntervalMs = 1400,
  children,
}: {
  baseSpawnIntervalMs?: number;
  children: ReactNode;
}) {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);

  const start = useCallback(() => dispatch({ type: "START" }), []);
  const reset = useCallback(() => dispatch({ type: "RESET" }), []);
  const registerHit = useCallback((points = 10) => dispatch({ type: "HIT", points }), []);
  const registerMiss = useCallback(() => dispatch({ type: "MISS" }), []);

  const level = Math.min(LEVEL_CAP, Math.floor(state.score / POINTS_PER_LEVEL) + 1);
  const speedMultiplier = 1 + (level - 1) * 0.18;
  const spawnIntervalMs = Math.round(baseSpawnIntervalMs * Math.pow(SPAWN_TIGHTENING_PER_LEVEL, level - 1));
  const accuracy =
    state.hits + state.misses === 0 ? 100 : Math.round((state.hits / (state.hits + state.misses)) * 100);

  const value = useMemo<GameEngine>(
    () => ({
      ...state,
      level,
      speedMultiplier,
      spawnIntervalMs,
      accuracy,
      baseSpawnIntervalMs,
      start,
      reset,
      registerHit,
      registerMiss,
    }),
    [state, level, speedMultiplier, spawnIntervalMs, accuracy, baseSpawnIntervalMs, start, reset, registerHit, registerMiss]
  );

  return <GameEngineContext.Provider value={value}>{children}</GameEngineContext.Provider>;
}

export function useGameEngine(): GameEngine {
  const ctx = useContext(GameEngineContext);
  if (!ctx) throw new Error("useGameEngine must be used within a GameEngineProvider");
  return ctx;
}
