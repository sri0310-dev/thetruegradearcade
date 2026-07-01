"use client";

import GameShell from "@/components/GameShell";
import { useGameEngine } from "@/lib/gameEngine";
import { useJudgmentGame } from "@/lib/useJudgmentGame";
import { getGameBySlug } from "@/lib/gamesCatalog";

const GAME = getGameBySlug("the-cloud-test")!;

function Glass({
  id,
  isBad,
  remainingMs,
  lifetimeMs,
  onJudge,
}: {
  id: number;
  isBad: boolean;
  remainingMs: number;
  lifetimeMs: number;
  onJudge: (id: number, saysBad: boolean) => void;
}) {
  const elapsed = 1 - remainingMs / lifetimeMs;
  const cloudiness = isBad ? Math.min(1, Math.max(0, elapsed / 0.6)) : elapsed * 0.05;
  const timePct = Math.max(0, (remainingMs / lifetimeMs) * 100);

  return (
    <div className="flex w-36 flex-col items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900 p-3">
      <div className="relative h-28 w-20 overflow-hidden rounded-b-xl rounded-t-md border-2 border-neutral-600 bg-neutral-950">
        <div
          className="absolute inset-x-0 bottom-0 top-6 transition-colors"
          style={{
            background: `linear-gradient(180deg, rgba(217,192,90,0.85), rgba(217,192,90,0.55))`,
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 top-6"
          style={{ background: `rgba(255,255,255,${cloudiness * 0.9})`, backdropFilter: cloudiness > 0.05 ? "blur(1px)" : "none" }}
        />
      </div>
      <div className="h-1 w-full overflow-hidden rounded bg-neutral-800">
        <div className="h-full bg-amber-400 transition-all" style={{ width: `${timePct}%` }} />
      </div>
      <div className="flex w-full gap-1">
        <button
          onClick={() => onJudge(id, false)}
          className="flex-1 rounded bg-emerald-700/70 py-1 text-xs font-semibold text-emerald-50 hover:bg-emerald-600"
        >
          Clear
        </button>
        <button
          onClick={() => onJudge(id, true)}
          className="flex-1 rounded bg-red-700/70 py-1 text-xs font-semibold text-red-50 hover:bg-red-600"
        >
          Cloudy
        </button>
      </div>
    </div>
  );
}

function CloudTestPlay() {
  const engine = useGameEngine();
  const { samples, judge } = useJudgmentGame({
    playing: engine.status === "playing",
    spawnIntervalMs: engine.spawnIntervalMs * 2.2,
    speedMultiplier: engine.speedMultiplier,
    baseLifetimeMs: 7000,
    badProbability: 0.5,
    maxConcurrent: Math.min(2 + engine.level, 5),
    onTimeout: engine.registerMiss,
  });

  function handleJudge(id: number, saysBad: boolean) {
    const correct = judge(id, saysBad);
    if (correct === true) engine.registerHit(10);
    else if (correct === false) engine.registerMiss();
  }

  return (
    <div className="flex h-[480px] w-full flex-wrap content-start items-start gap-4 overflow-y-auto rounded-lg border border-neutral-800 bg-neutral-900 p-4">
      {samples.length === 0 && (
        <p className="w-full pt-16 text-center text-sm text-neutral-600">
          Samples chilling — the next glass is on its way.
        </p>
      )}
      {samples.map((s) => (
        <Glass
          key={s.id}
          id={s.id}
          isBad={s.isBad}
          remainingMs={s.remainingMs}
          lifetimeMs={s.lifetimeMs}
          onJudge={handleJudge}
        />
      ))}
    </div>
  );
}

export default function TheCloudTest() {
  return (
    <GameShell
      gameId={GAME.id}
      gameTitle={GAME.title}
      sku={GAME.sku}
      categoryLabel={GAME.categoryLabel}
      winDetail={GAME.winDetail}
      loseDetail={GAME.loseDetail}
      baseSpawnIntervalMs={1600}
      instructions="Oil samples chill in parallel. Pure cold-pressed stays clear. Oil cut with refined oil clouds up. Call each glass Clear or Cloudy before its timer runs out."
    >
      <CloudTestPlay />
    </GameShell>
  );
}
