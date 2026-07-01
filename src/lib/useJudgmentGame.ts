"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLatestRef } from "./useLatestRef";

export interface JudgmentSample {
  id: number;
  /** The correct call: true if this sample should be flagged/failed. */
  isBad: boolean;
  lifetimeMs: number;
  remainingMs: number;
}

interface UseJudgmentGameArgs {
  playing: boolean;
  /** Time between new samples appearing. */
  spawnIntervalMs: number;
  /** Higher speed shortens how long a player has to call each sample. */
  speedMultiplier: number;
  /** Time allotted to judge a sample at speedMultiplier = 1. */
  baseLifetimeMs?: number;
  /** Chance [0-1] a spawned sample is adulterated (the correct call is "fail"). */
  badProbability?: number;
  maxConcurrent?: number;
  /** Fired when a sample's timer runs out before the player judges it. */
  onTimeout: () => void;
}

/** Shared engine for "samples appear, call pass/fail before the timer runs out." */
export function useJudgmentGame({
  playing,
  spawnIntervalMs,
  speedMultiplier,
  baseLifetimeMs = 6000,
  badProbability = 0.5,
  maxConcurrent = 3,
  onTimeout,
}: UseJudgmentGameArgs) {
  const [samples, setSamples] = useState<JudgmentSample[]>([]);
  const samplesRef = useRef<JudgmentSample[]>([]);
  const idRef = useRef(0);
  const rafRef = useRef<number | undefined>(undefined);

  const spawnIntervalRef = useLatestRef(spawnIntervalMs);
  const speedRef = useLatestRef(speedMultiplier);
  const badProbRef = useLatestRef(badProbability);
  const maxConcurrentRef = useLatestRef(maxConcurrent);
  const baseLifetimeRef = useLatestRef(baseLifetimeMs);
  const onTimeoutRef = useLatestRef(onTimeout);

  const judge = useCallback((id: number, saysBad: boolean): boolean | null => {
    const sample = samplesRef.current.find((s) => s.id === id);
    if (!sample) return null;
    samplesRef.current = samplesRef.current.filter((s) => s.id !== id);
    setSamples(samplesRef.current);
    return saysBad === sample.isBad;
  }, []);

  useEffect(() => {
    if (!playing) {
      samplesRef.current = [];
      // eslint-disable-next-line react-hooks/set-state-in-effect -- clears the rAF-driven sample list when play stops
      setSamples([]);
      return;
    }

    let lastFrame = performance.now();
    let lastSpawn = performance.now();

    function tick(now: number) {
      const dt = now - lastFrame;
      lastFrame = now;

      let current = samplesRef.current;

      if (now - lastSpawn >= spawnIntervalRef.current && current.length < maxConcurrentRef.current) {
        lastSpawn = now;
        const lifetimeMs = baseLifetimeRef.current / speedRef.current;
        current = [
          ...current,
          {
            id: idRef.current++,
            isBad: Math.random() < badProbRef.current,
            lifetimeMs,
            remainingMs: lifetimeMs,
          },
        ];
      }

      const next: JudgmentSample[] = [];
      let timedOut = 0;
      for (const sample of current) {
        const remainingMs = sample.remainingMs - dt;
        if (remainingMs <= 0) {
          timedOut += 1;
          continue;
        }
        next.push({ ...sample, remainingMs });
      }

      samplesRef.current = next;
      setSamples(next);
      for (let i = 0; i < timedOut; i++) onTimeoutRef.current();

      rafRef.current = requestAnimationFrame(tick);
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- refs are stable identities; excluded intentionally so the rAF loop only restarts on `playing` change
  }, [playing]);

  return { samples, judge };
}
