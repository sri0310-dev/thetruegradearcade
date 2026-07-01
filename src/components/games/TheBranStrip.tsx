"use client";

import { useState } from "react";
import GameShell from "@/components/GameShell";
import { useGameEngine } from "@/lib/gameEngine";
import { StreamItemConfig, useStreamGame } from "@/lib/useStreamGame";
import { getGameBySlug } from "@/lib/gamesCatalog";

const GAME = getGameBySlug("the-bran-strip")!;
const LANES = 2;

type Mode = "atta" | "organic";

const ITEM_TYPES_ATTA: StreamItemConfig[] = [
  { kind: "wheat", isBad: false, weight: 60 },
  { kind: "maida", isBad: true, weight: 40 },
];

const ITEM_TYPES_ORGANIC: StreamItemConfig[] = [
  { kind: "wheat", isBad: false, weight: 55 },
  { kind: "maida", isBad: true, weight: 30 },
  { kind: "contamination", isBad: true, weight: 15 },
];

const ITEM_VISUAL: Record<string, { label: string; className: string }> = {
  wheat: {
    label: "",
    className:
      "bg-gradient-to-br from-amber-700/70 to-yellow-900/70 rounded-[45%_55%_60%_40%/50%_45%_55%_50%]",
  },
  maida: {
    label: "",
    className: "rounded-full bg-neutral-50/90",
  },
  contamination: {
    label: "",
    className:
      "bg-gradient-to-br from-amber-700/70 to-yellow-900/70 rounded-[45%_55%_60%_40%/50%_45%_55%_50%] ring-2 ring-red-500/80",
  },
};

function BranStripPlay({ mode }: { mode: Mode }) {
  const engine = useGameEngine();
  const itemTypes = mode === "organic" ? ITEM_TYPES_ORGANIC : ITEM_TYPES_ATTA;
  const { items, removeItem } = useStreamGame({
    playing: engine.status === "playing",
    laneCount: LANES,
    itemTypes,
    spawnIntervalMs: engine.spawnIntervalMs,
    speedMultiplier: engine.speedMultiplier,
    baseDurationMs: 2800,
    onCrossBad: engine.registerMiss,
  });

  function handleTap(id: number, isBad: boolean) {
    if (isBad) engine.registerHit(10);
    removeItem(id);
  }

  return (
    <div className="relative h-[480px] w-full overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900">
      <div className="grid h-full grid-cols-2">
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
                    className={`absolute left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center -translate-y-1/2 ${visual.className}`}
                    aria-label={item.kind}
                  >
                    {item.kind === "wheat" || item.kind === "contamination" ? (
                      <>
                        <span className="absolute left-3 top-3 h-1 w-1 rounded-full bg-neutral-900/60" />
                        <span className="absolute right-3 bottom-4 h-1 w-1 rounded-full bg-neutral-900/60" />
                      </>
                    ) : null}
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

export default function TheBranStrip() {
  const [mode, setMode] = useState<Mode>("atta");
  const activeMode = GAME.modes!.find((m) => m.id === mode)!;

  return (
    <>
      <div className="mx-auto max-w-3xl px-4 pt-4">
        <div className="flex gap-2 rounded-lg border border-neutral-800 bg-neutral-900 p-1">
          {GAME.modes!.map((m, i) => {
            const modeId = m.id as Mode;
            const isActive = mode === modeId;
            return (
              <button
                key={m.id}
                onClick={() => setMode(modeId)}
                className={`flex-1 rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-amber-400 text-neutral-900"
                    : "bg-transparent text-neutral-400 hover:text-neutral-200"
                }`}
              >
                {GAME.modes![i].label}
              </button>
            );
          })}
        </div>
      </div>

      <GameShell
        gameId={GAME.id}
        gameTitle={GAME.title}
        sku={GAME.sku}
        categoryLabel={activeMode.categoryLabel}
        winDetail={activeMode.winDetail}
        loseDetail={activeMode.loseDetail}
        baseSpawnIntervalMs={700}
        instructions={
          mode === "organic"
            ? "Flour clumps fall through the sieve. Tap out fine white maida AND reddish cross-batch contamination before they cross the pack line. Leave the textured whole-wheat clumps alone."
            : "Flour clumps fall through the sieve. Tap out the fine white maida/chalk-cut flour before it crosses the pack line. Leave the textured whole-wheat clumps alone."
        }
      >
        <BranStripPlay mode={mode} />
      </GameShell>
    </>
  );
}
