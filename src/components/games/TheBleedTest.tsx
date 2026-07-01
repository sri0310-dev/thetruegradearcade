"use client";

import GameShell from "@/components/GameShell";
import { useGameEngine } from "@/lib/gameEngine";
import { useJudgmentGame } from "@/lib/useJudgmentGame";
import { getGameBySlug } from "@/lib/gamesCatalog";

const GAME = getGameBySlug("the-bleed-test")!;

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
  const bleedAmount = isBad ? Math.min(1, Math.max(0, elapsed / 0.5)) : elapsed * 0.05;
  const timePct = Math.max(0, (remainingMs / lifetimeMs) * 100);

  return (
    <div className="flex w-36 flex-col items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900 p-3">
      <div className="relative h-28 w-20 overflow-hidden rounded-b-xl rounded-t-md border-2 border-neutral-600 bg-neutral-950">
        {/* water */}
        <div
          className="absolute inset-x-0 bottom-0 top-6"
          style={{ background: "rgba(180,210,225,0.35)" }}
        />
        {/* yellow bleed rising up from the dal into the water */}
        <div
          className="absolute inset-x-0 bottom-2 transition-all"
          style={{
            top: `${6 + (1 - bleedAmount) * 70}%`,
            background: `linear-gradient(180deg, rgba(224,165,44,${0.15 + bleedAmount * 0.7}), rgba(224,165,44,${bleedAmount * 0.55}))`,
          }}
        />
        {/* dal sitting at the bottom of the glass */}
        <div className="absolute inset-x-2 bottom-1 flex h-4 items-end justify-center gap-0.5">
          <div className="h-2 w-2 rounded-full bg-[#c9a86a]" />
          <div className="h-2.5 w-2.5 rounded-full bg-[#d1af74]" />
          <div className="h-2 w-2 rounded-full bg-[#c9a86a]" />
          <div className="h-2 w-2 rounded-full bg-[#bf9d5f]" />
        </div>
      </div>
      <div className="h-1 w-full overflow-hidden rounded bg-neutral-800">
        <div className="h-full bg-amber-400 transition-all" style={{ width: `${timePct}%` }} />
      </div>
      <div className="flex w-full gap-1">
        <button
          onClick={() => onJudge(id, false)}
          className="flex-1 rounded bg-emerald-700/70 py-1 text-xs font-semibold text-emerald-50 hover:bg-emerald-600"
        >
          No Bleed
        </button>
        <button
          onClick={() => onJudge(id, true)}
          className="flex-1 rounded bg-red-700/70 py-1 text-xs font-semibold text-red-50 hover:bg-red-600"
        >
          Bleed
        </button>
      </div>
    </div>
  );
}

function BleedTestPlay() {
  const engine = useGameEngine();
  const { samples, judge } = useJudgmentGame({
    playing: engine.status === "playing",
    spawnIntervalMs: engine.spawnIntervalMs * 2,
    speedMultiplier: engine.speedMultiplier,
    baseLifetimeMs: 6500,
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
          Samples soaking — the next glass is on its way.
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

export default function TheBleedTest() {
  return (
    <GameShell
      gameId={GAME.id}
      gameTitle={GAME.title}
      sku={GAME.sku}
      categoryLabel={GAME.categoryLabel}
      winDetail={GAME.winDetail}
      loseDetail={GAME.loseDetail}
      baseSpawnIntervalMs={1600}
      instructions="Dal samples soak in glasses of water in parallel. Genuine unpolished dal stays clear. Kesari dal blend and artificial yellow dye bleed colour into the water within seconds. Call each glass No Bleed or Bleed before its timer runs out."
    >
      <BleedTestPlay />
    </GameShell>
  );
}
