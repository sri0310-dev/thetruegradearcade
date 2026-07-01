"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLatestRef } from "./useLatestRef";

export interface StreamItemConfig {
  kind: string;
  /** Tapping this before it crosses scores a hit; letting it cross costs a life. */
  isBad: boolean;
  /** Relative spawn frequency. */
  weight: number;
}

export interface StreamItem {
  id: number;
  lane: number;
  kind: string;
  isBad: boolean;
  /** 0 at spawn, 1 when it crosses the line. */
  progress: number;
}

interface UseStreamGameArgs {
  playing: boolean;
  laneCount: number;
  itemTypes: StreamItemConfig[];
  spawnIntervalMs: number;
  speedMultiplier: number;
  /** Time in ms to travel from progress 0 to 1 at speedMultiplier = 1. */
  baseDurationMs?: number;
  onCrossBad: () => void;
}

/** Shared engine for the "items stream past, tap the bad ones before they cross" pattern. */
export function useStreamGame({
  playing,
  laneCount,
  itemTypes,
  spawnIntervalMs,
  speedMultiplier,
  baseDurationMs = 3200,
  onCrossBad,
}: UseStreamGameArgs) {
  const [items, setItems] = useState<StreamItem[]>([]);
  const itemsRef = useRef<StreamItem[]>([]);
  const idRef = useRef(0);
  const rafRef = useRef<number | undefined>(undefined);

  const spawnIntervalRef = useLatestRef(spawnIntervalMs);
  const speedRef = useLatestRef(speedMultiplier);
  const itemTypesRef = useLatestRef(itemTypes);
  const onCrossBadRef = useLatestRef(onCrossBad);

  const removeItem = useCallback((id: number) => {
    itemsRef.current = itemsRef.current.filter((it) => it.id !== id);
    setItems(itemsRef.current);
  }, []);

  useEffect(() => {
    if (!playing) {
      itemsRef.current = [];
      // eslint-disable-next-line react-hooks/set-state-in-effect -- clears the rAF-driven item list when play stops
      setItems([]);
      return;
    }

    let lastFrame = performance.now();
    let lastSpawn = performance.now();

    function tick(now: number) {
      const dt = now - lastFrame;
      lastFrame = now;

      let current = itemsRef.current;

      if (now - lastSpawn >= spawnIntervalRef.current) {
        lastSpawn = now;
        const types = itemTypesRef.current;
        const totalWeight = types.reduce((s, t) => s + t.weight, 0);
        let r = Math.random() * totalWeight;
        const chosen = types.find((t) => (r -= t.weight) <= 0) ?? types[0];
        current = [
          ...current,
          {
            id: idRef.current++,
            lane: Math.floor(Math.random() * laneCount),
            kind: chosen.kind,
            isBad: chosen.isBad,
            progress: 0,
          },
        ];
      }

      const next: StreamItem[] = [];
      let crossedBad = 0;
      for (const item of current) {
        const progress = item.progress + (dt / baseDurationMs) * speedRef.current;
        if (progress >= 1) {
          if (item.isBad) crossedBad += 1;
          continue;
        }
        next.push({ ...item, progress });
      }

      itemsRef.current = next;
      setItems(next);
      // Fired here, outside any React state updater, so it's safe to dispatch
      // to the (unrelated) GameEngineProvider without violating render purity.
      for (let i = 0; i < crossedBad; i++) onCrossBadRef.current();

      rafRef.current = requestAnimationFrame(tick);
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- refs are stable identities; excluded intentionally so the rAF loop only restarts on these three
  }, [playing, laneCount, baseDurationMs]);

  return { items, removeItem };
}
