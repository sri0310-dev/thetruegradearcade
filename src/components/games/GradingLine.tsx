"use client";

import GameShell from "@/components/GameShell";
import { useGameEngine } from "@/lib/gameEngine";
import { StreamItemConfig, useStreamGame } from "@/lib/useStreamGame";
import { getGameBySlug } from "@/lib/gamesCatalog";

const GAME = getGameBySlug("grading-line")!;
const LANES = 3;

const ITEM_TYPES: StreamItemConfig[] = [
  { kind: "cashew", isBad: false, weight: 62 },
  { kind: "stone", isBad: true, weight: 10 },
  { kind: "broken", isBad: true, weight: 10 },
  { kind: "mold", isBad: true, weight: 9 },
  { kind: "shell", isBad: true, weight: 9 },
];

const ITEM_VISUAL: Record<string, { label: string; className: string }> = {
  cashew: { label: "🥜", className: "bg-amber-200/20" },
  stone: { label: "🪨", className: "bg-neutral-500/30 ring-2 ring-red-500/70" },
  broken: { label: "💔", className: "bg-orange-500/20 ring-2 ring-red-500/70" },
  mold: { label: "🟢", className: "bg-lime-700/30 ring-2 ring-red-500/70" },
  shell: { label: "🔺", className: "bg-yellow-900/30 ring-2 ring-red-500/70" },
};

function GradingLinePlay() {
  const engine = useGameEngine();
  const { items, removeItem } = useStreamGame({
    playing: engine.status === "playing",
    laneCount: LANES,
    itemTypes: ITEM_TYPES,
    spawnIntervalMs: engine.spawnIntervalMs,
    speedMultiplier: engine.speedMultiplier,
    baseDurationMs: 2600,
    onCrossBad: engine.registerMiss,
  });

  function handleTap(id: number, isBad: boolean) {
    if (isBad) engine.registerHit(10);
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
                    className={`absolute left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full text-2xl ${visual.className}`}
                    aria-label={item.kind}
                  >
                    {visual.label}
                  </button>
                );
              })}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-8 border-t-2 border-dashed border-red-500/70">
        <span className="absolute -top-5 right-2 text-[10px] uppercase tracking-widest text-red-400">
          Grade Line
        </span>
      </div>
    </div>
  );
}

export default function GradingLine() {
  return (
    <GameShell
      gameId={GAME.id}
      gameTitle={GAME.title}
      sku={GAME.sku}
      categoryLabel={GAME.categoryLabel}
      winDetail={GAME.winDetail}
      loseDetail={GAME.loseDetail}
      baseSpawnIntervalMs={750}
      instructions="Cashews stream down three lanes. Tap stone, broken kernel, mold, and shell fragment before they cross the grade line. Leave the good kernels alone."
    >
      <GradingLinePlay />
    </GameShell>
  );
}
