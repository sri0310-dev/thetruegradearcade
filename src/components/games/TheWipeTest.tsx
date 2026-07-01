"use client";

import GameShell from "@/components/GameShell";
import { useGameEngine } from "@/lib/gameEngine";
import { StreamItemConfig, useStreamGame } from "@/lib/useStreamGame";
import { getGameBySlug } from "@/lib/gamesCatalog";

const GAME = getGameBySlug("the-wipe-test")!;
const LANES = 3;

const ITEM_TYPES: StreamItemConfig[] = [
  { kind: "genuine", isBad: false, weight: 68 },
  { kind: "talc", isBad: true, weight: 32 },
];

const ITEM_VISUAL: Record<string, { className: string }> = {
  genuine: {
    className:
      "bg-gradient-to-br from-amber-50/80 via-amber-100/60 to-amber-200/40",
  },
  talc: {
    className:
      "bg-gradient-to-br from-white via-white/90 to-neutral-100 ring-2 ring-white/70 shadow-[0_0_8px_rgba(255,255,255,0.6)]",
  },
};

function TheWipeTestPlay() {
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
                    className={`absolute left-1/2 flex h-6 w-12 -translate-x-1/2 items-center justify-center rounded-full ${visual.className}`}
                    aria-label={item.kind === "talc" ? "talc-coated grain" : "genuine grain"}
                  >
                    {item.isBad && (
                      <span className="pointer-events-none select-none text-[9px] font-semibold uppercase tracking-widest text-neutral-700/70">
                        Wipe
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
          Pack Line
        </span>
      </div>
    </div>
  );
}

export default function TheWipeTest() {
  return (
    <GameShell
      gameId={GAME.id}
      gameTitle={GAME.title}
      sku={GAME.sku}
      categoryLabel={GAME.categoryLabel}
      winDetail={GAME.winDetail}
      loseDetail={GAME.loseDetail}
      baseSpawnIntervalMs={750}
      instructions="Rice grain clusters stream down three lanes toward the pack line. Wipe out the talc-coated clusters — the ones with a bright white glow — before they cross. Leave the genuine cream-colored grain alone."
    >
      <TheWipeTestPlay />
    </GameShell>
  );
}
