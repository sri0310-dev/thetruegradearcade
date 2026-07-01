"use client";

import GameShell from "@/components/GameShell";
import { useGameEngine } from "@/lib/gameEngine";
import { StreamItemConfig, useStreamGame } from "@/lib/useStreamGame";
import { getGameBySlug } from "@/lib/gamesCatalog";

const GAME = getGameBySlug("grass-seed-sort")!;
const LANES = 3;

const ITEM_TYPES: StreamItemConfig[] = [
  { kind: "cumin", isBad: false, weight: 65 },
  { kind: "impostor", isBad: true, weight: 35 },
];

const ITEM_VISUAL: Record<string, { className: string }> = {
  cumin: {
    className:
      "h-2.5 w-6 rounded-[999px_999px_999px_999px/60%_60%_40%_40%] bg-amber-700/80 border border-amber-400/40 rotate-[18deg]",
  },
  impostor: {
    className: "h-2 w-6 rounded-sm bg-neutral-500/70 border border-neutral-400/30 rotate-[2deg]",
  },
};

function GrassSeedSortPlay() {
  const engine = useGameEngine();
  const { items, removeItem } = useStreamGame({
    playing: engine.status === "playing",
    laneCount: LANES,
    itemTypes: ITEM_TYPES,
    spawnIntervalMs: engine.spawnIntervalMs,
    speedMultiplier: engine.speedMultiplier,
    baseDurationMs: 2400,
    onCrossBad: engine.registerMiss,
  });

  function handleTap(id: number, isBad: boolean) {
    if (!isBad) return;
    engine.registerHit(10);
    removeItem(id);
  }

  return (
    <div className="relative h-[480px] w-full overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900">
      <div className="grid h-full grid-cols-3">
        {Array.from({ length: LANES }).map((_, lane) => (
          <div key={lane} className="relative border-r border-neutral-800 last:border-r-0">
            {items
              .filter((it) => it.lane === lane)
              .map((item) => {
                const visual = ITEM_VISUAL[item.kind];
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTap(item.id, item.isBad)}
                    style={{ top: `${item.progress * 100}%` }}
                    className={`absolute left-1/2 flex -translate-x-1/2 items-center justify-center ${visual.className}`}
                    aria-label={item.kind}
                  />
                );
              })}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-8 border-t-2 border-dashed border-red-500/70">
        <span className="absolute -top-5 right-2 text-[10px] uppercase tracking-widest text-red-400">
          Sort Line
        </span>
      </div>
    </div>
  );
}

export default function GrassSeedSort() {
  return (
    <GameShell
      gameId={GAME.id}
      gameTitle={GAME.title}
      sku={GAME.sku}
      categoryLabel={GAME.categoryLabel}
      winDetail={GAME.winDetail}
      loseDetail={GAME.loseDetail}
      baseSpawnIntervalMs={700}
      instructions="Jeera streams down three lanes at speed. Tap the straighter, flatter, duller grass-seed impostors before they cross the sort line. Leave the curved, ridged real cumin alone."
    >
      <GrassSeedSortPlay />
    </GameShell>
  );
}
