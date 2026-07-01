"use client";

import GameShell from "@/components/GameShell";
import { useGameEngine } from "@/lib/gameEngine";
import { StreamItemConfig, useStreamGame } from "@/lib/useStreamGame";
import { getGameBySlug } from "@/lib/gamesCatalog";

const GAME = getGameBySlug("one-of-these-seeds-is-lying")!;
const LANES = 3;

const ITEM_TYPES: StreamItemConfig[] = [
  { kind: "pepper", isBad: false, weight: 70 },
  { kind: "papaya", isBad: true, weight: 30 },
];

const ITEM_VISUAL: Record<string, { className: string }> = {
  pepper: { className: "bg-neutral-900 ring-2 ring-neutral-700" },
  papaya: { className: "bg-[radial-gradient(circle_at_35%_35%,#d9c79a,#b89a68_70%)] ring-2 ring-red-500/70" },
};

function OneOfTheseSeedsIsLyingPlay() {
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
                const isPapaya = item.kind === "papaya";
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTap(item.id, item.isBad)}
                    style={{ top: `${item.progress * 100}%` }}
                    className={`absolute left-1/2 -translate-x-1/2 ${
                      isPapaya ? "h-6 w-9 rounded-[50%] rotate-6" : "h-7 w-7 rounded-full"
                    } ${visual.className}`}
                    aria-label={item.kind === "pepper" ? "genuine peppercorn" : "papaya seed filler"}
                  >
                    {isPapaya && (
                      <span className="pointer-events-none absolute inset-0 flex items-center justify-center gap-1">
                        <span className="h-1 w-1 rounded-full bg-neutral-800/60" />
                        <span className="h-1 w-1 rounded-full bg-neutral-800/40" />
                      </span>
                    )}
                  </button>
                );
              })}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-8 border-t-2 border-dashed border-red-500/70">
        <span className="absolute -top-5 right-2 text-[10px] uppercase tracking-widest text-red-400">
          Bulk Line
        </span>
      </div>
    </div>
  );
}

export default function OneOfTheseSeedsIsLying() {
  return (
    <GameShell
      gameId={GAME.id}
      gameTitle={GAME.title}
      sku={GAME.sku}
      categoryLabel={GAME.categoryLabel}
      winDetail={GAME.winDetail}
      loseDetail={GAME.loseDetail}
      baseSpawnIntervalMs={700}
      instructions="Peppercorns stream down three lanes. Tap the flatter, slightly wrinkled papaya seeds before they cross the bulk line. Leave the true round peppercorns alone."
    >
      <OneOfTheseSeedsIsLyingPlay />
    </GameShell>
  );
}
