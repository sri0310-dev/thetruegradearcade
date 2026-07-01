"use client";

import { useEffect, useRef, useState } from "react";
import GameShell from "@/components/GameShell";
import { useGameEngine } from "@/lib/gameEngine";
import { useLatestRef } from "@/lib/useLatestRef";
import { getGameBySlug } from "@/lib/gamesCatalog";

const GAME = getGameBySlug("the-winnow")!;

const HUSK_CLEAR_THRESHOLD = 35; // tilt above this starts blowing husk off
const SEED_LOSS_THRESHOLD = 75; // tilt above this starts losing good seed too
const BASE_TRAY_TIME_MS = 11000;
const WIN_HUSK_PCT = 2;
const SEED_FLOOR_PCT = 60;

function WinnowPlay() {
  const engine = useGameEngine();
  const [tilt, setTilt] = useState(30);
  const [huskLevel, setHuskLevel] = useState(100);
  const [seedRetention, setSeedRetention] = useState(100);
  const [trayTimeLeft, setTrayTimeLeft] = useState(BASE_TRAY_TIME_MS);

  const tiltRef = useLatestRef(tilt);
  const speedRef = useLatestRef(engine.speedMultiplier);
  const stateRef = useRef({ husk: 100, seed: 100, timeLeft: BASE_TRAY_TIME_MS });
  const registerHitRef = useLatestRef(engine.registerHit);
  const registerMissRef = useLatestRef(engine.registerMiss);

  useEffect(() => {
    if (engine.status !== "playing") return;

    stateRef.current = { husk: 100, seed: 100, timeLeft: BASE_TRAY_TIME_MS / speedRef.current };
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initializes the tray gauges when a fresh batch starts
    setHuskLevel(100);
    setSeedRetention(100);
    setTrayTimeLeft(stateRef.current.timeLeft);

    let last = performance.now();
    let raf: number;

    function tick(now: number) {
      const dt = now - last;
      last = now;
      const t = tiltRef.current;
      const s = stateRef.current;

      if (t > HUSK_CLEAR_THRESHOLD) {
        s.husk = Math.max(0, s.husk - ((t - HUSK_CLEAR_THRESHOLD) / 40) * (dt / 1000) * 20);
      }
      if (t > SEED_LOSS_THRESHOLD) {
        s.seed = Math.max(0, s.seed - ((t - SEED_LOSS_THRESHOLD) / 25) * (dt / 1000) * 22);
      }
      s.timeLeft -= dt;

      let outcome: "win" | "fail" | null = null;
      if (s.husk <= WIN_HUSK_PCT && s.seed >= 85) outcome = "win";
      else if (s.seed < SEED_FLOOR_PCT) outcome = "fail";
      else if (s.timeLeft <= 0) outcome = "fail";

      if (outcome) {
        if (outcome === "win") registerHitRef.current(40);
        else registerMissRef.current();
        s.husk = 100;
        s.seed = 100;
        s.timeLeft = BASE_TRAY_TIME_MS / speedRef.current;
      }

      setHuskLevel(s.husk);
      setSeedRetention(s.seed);
      setTrayTimeLeft(s.timeLeft);

      raf = requestAnimationFrame(tick);
    }

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- refs are stable identities; excluded intentionally so the rAF loop only restarts on status change
  }, [engine.status]);

  const timePct = Math.max(0, (trayTimeLeft / (BASE_TRAY_TIME_MS / engine.speedMultiplier)) * 100);

  return (
    <div className="flex h-[480px] w-full flex-col items-center justify-center gap-8 rounded-lg border border-neutral-800 bg-neutral-900 p-6">
      <div className="w-full max-w-sm">
        <div
          className="relative mx-auto h-40 w-64 rounded-b-3xl rounded-t-lg border-2 border-neutral-600 bg-gradient-to-b from-neutral-700 to-neutral-800 transition-transform"
          style={{ transform: `rotate(${(tilt - 50) * 0.25}deg)` }}
        >
          <div
            className="absolute inset-x-2 bottom-2 rounded-b-2xl bg-gradient-to-t from-amber-700 to-amber-500 transition-all"
            style={{ height: `${Math.max(10, huskLevel) * 0.7}%`, opacity: huskLevel / 100 }}
          />
          <div
            className="absolute inset-x-2 bottom-2 rounded-b-2xl bg-gradient-to-t from-emerald-700 to-emerald-500 transition-all"
            style={{ height: `${(seedRetention / 100) * 40}%` }}
          />
        </div>
      </div>

      <div className="w-full max-w-sm space-y-3">
        <div>
          <div className="mb-1 flex justify-between text-xs text-neutral-400">
            <span>Husk</span>
            <span className={huskLevel <= WIN_HUSK_PCT ? "text-emerald-400" : ""}>
              {huskLevel.toFixed(1)}%
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded bg-neutral-800">
            <div className="h-full bg-amber-500 transition-all" style={{ width: `${huskLevel}%` }} />
          </div>
        </div>
        <div>
          <div className="mb-1 flex justify-between text-xs text-neutral-400">
            <span>Seed retention</span>
            <span className={seedRetention < SEED_FLOOR_PCT ? "text-red-400" : ""}>
              {seedRetention.toFixed(1)}%
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded bg-neutral-800">
            <div className="h-full bg-emerald-500 transition-all" style={{ width: `${seedRetention}%` }} />
          </div>
        </div>
        <div>
          <div className="mb-1 flex justify-between text-xs text-neutral-400">
            <span>Tray time</span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded bg-neutral-800">
            <div className="h-full bg-neutral-400 transition-all" style={{ width: `${timePct}%` }} />
          </div>
        </div>

        <label className="block pt-2 text-xs uppercase tracking-widest text-neutral-500">
          Tilt the tray
        </label>
        <input
          type="range"
          min={0}
          max={100}
          value={tilt}
          onChange={(e) => setTilt(Number(e.target.value))}
          className="w-full accent-amber-400"
        />
        <div className="flex justify-between text-[10px] text-neutral-600">
          <span>Flat (nothing blows off)</span>
          <span>Vertical (blows everything off)</span>
        </div>
      </div>
    </div>
  );
}

export default function TheWinnow() {
  return (
    <GameShell
      gameId={GAME.id}
      gameTitle={GAME.title}
      sku={GAME.sku}
      categoryLabel={GAME.categoryLabel}
      winDetail={GAME.winDetail}
      loseDetail={GAME.loseDetail}
      instructions="Drag the tilt slider to blow chaff and husk off the tray. Too gentle and husk stays. Too aggressive and you blow away good seed with it."
    >
      <WinnowPlay />
    </GameShell>
  );
}
