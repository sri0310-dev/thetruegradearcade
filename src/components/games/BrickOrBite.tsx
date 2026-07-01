"use client";

import { useEffect, useRef, useState } from "react";
import GameShell from "@/components/GameShell";
import { useGameEngine } from "@/lib/gameEngine";
import { useLatestRef } from "@/lib/useLatestRef";
import { getGameBySlug } from "@/lib/gamesCatalog";

const GAME = getGameBySlug("brick-or-bite")!;

const REGEN_MS = 3000; // constant charge regen rate, not scaled by speed
const BASE_PILE_MS = 6000; // pile refresh timer, scales with speed (faster at higher levels)
const MAX_CHARGES = 3;
const GRID_SIZE = 9;
const BAD_CHANCE = 0.35;

interface Patch {
  id: number;
  isBad: boolean;
  revealed: boolean;
}

function generatePatches(): Patch[] {
  const patches: Patch[] = Array.from({ length: GRID_SIZE }, (_, i) => ({
    id: i,
    isBad: Math.random() < BAD_CHANCE,
    revealed: false,
  }));
  if (!patches.some((p) => p.isBad)) {
    patches[Math.floor(Math.random() * GRID_SIZE)].isBad = true;
  }
  return patches;
}

interface TickState {
  patches: Patch[];
  charges: number;
  pileTimeLeft: number;
  msSinceLastCharge: number;
}

function BrickOrBitePlay() {
  const engine = useGameEngine();
  const [patches, setPatches] = useState<Patch[]>(() => generatePatches());
  const [charges, setCharges] = useState(MAX_CHARGES);
  const [pileTimeLeft, setPileTimeLeft] = useState(BASE_PILE_MS);

  const speedRef = useLatestRef(engine.speedMultiplier);
  const registerMissRef = useLatestRef(engine.registerMiss);

  const stateRef = useRef<TickState>({
    patches: generatePatches(),
    charges: MAX_CHARGES,
    pileTimeLeft: BASE_PILE_MS,
    msSinceLastCharge: 0,
  });

  useEffect(() => {
    if (engine.status !== "playing") return;

    const initialPileMs = BASE_PILE_MS / speedRef.current;
    stateRef.current = {
      patches: generatePatches(),
      charges: MAX_CHARGES,
      pileTimeLeft: initialPileMs,
      msSinceLastCharge: 0,
    };
    setPatches(stateRef.current.patches);
    setCharges(stateRef.current.charges);
    setPileTimeLeft(stateRef.current.pileTimeLeft);

    let last = performance.now();
    let raf: number;

    function tick(now: number) {
      const dt = now - last;
      last = now;
      const s = stateRef.current;

      // Charge regeneration: constant rate, independent of speed.
      if (s.charges < MAX_CHARGES) {
        s.msSinceLastCharge += dt;
        if (s.msSinceLastCharge >= REGEN_MS) {
          s.msSinceLastCharge -= REGEN_MS;
          s.charges = Math.min(MAX_CHARGES, s.charges + 1);
        }
      } else {
        s.msSinceLastCharge = 0;
      }

      // Pile refresh countdown: scales with speed (faster turnover at higher levels).
      s.pileTimeLeft -= dt;
      if (s.pileTimeLeft <= 0) {
        for (const p of s.patches) {
          if (p.isBad && !p.revealed) {
            registerMissRef.current();
          }
        }
        s.patches = generatePatches();
        s.pileTimeLeft = BASE_PILE_MS / speedRef.current;
      }

      setPatches(s.patches);
      setCharges(s.charges);
      setPileTimeLeft(s.pileTimeLeft);

      raf = requestAnimationFrame(tick);
    }

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- refs are stable identities; excluded intentionally so the rAF loop only restarts on status change
  }, [engine.status]);

  function handleSwab(patchId: number) {
    const s = stateRef.current;
    if (s.charges < 1) return;
    const patch = s.patches.find((p) => p.id === patchId);
    if (!patch || patch.revealed) return;

    patch.revealed = true;
    s.charges -= 1;
    setPatches([...s.patches]);
    setCharges(s.charges);

    if (patch.isBad) {
      engine.registerHit(15);
    }
  }

  const pileMs = BASE_PILE_MS / engine.speedMultiplier;
  const pilePct = Math.max(0, Math.min(100, (pileTimeLeft / pileMs) * 100));

  return (
    <div className="flex h-[480px] w-full flex-col items-center justify-center gap-6 rounded-lg border border-neutral-800 bg-neutral-900 p-6">
      <div className="grid w-full max-w-sm grid-cols-3 gap-2">
        {patches.map((patch) => (
          <button
            key={patch.id}
            type="button"
            onClick={() => handleSwab(patch.id)}
            disabled={patch.revealed || charges < 1}
            className="relative aspect-square overflow-hidden rounded-md border border-neutral-700 transition-transform enabled:hover:scale-[1.03] disabled:cursor-default"
            style={
              !patch.revealed
                ? {
                    background:
                      "radial-gradient(circle at 35% 35%, #8a2e1f 0%, #6b2216 55%, #5c1c12 100%)",
                  }
                : patch.isBad
                ? { background: "#5c1c12" }
                : {
                    background:
                      "linear-gradient(160deg, #7a2a1c 0%, #8f3623 100%)",
                  }
            }
          >
            {patch.revealed && patch.isBad && (
              <>
                <span className="absolute left-[10%] top-1/2 h-[3px] w-[80%] -translate-y-3 rotate-[18deg] bg-orange-400/90" />
                <span className="absolute left-[5%] top-1/2 h-[2px] w-[70%] translate-y-1 -rotate-[10deg] bg-red-400/90" />
                <span className="absolute left-[15%] top-1/2 h-[2px] w-[60%] translate-y-4 rotate-[30deg] bg-orange-300/80" />
              </>
            )}
            {!patch.revealed && charges < 1 && (
              <span className="absolute inset-0 bg-neutral-950/40" />
            )}
          </button>
        ))}
      </div>

      <div className="w-full max-w-sm space-y-3">
        <div>
          <div className="mb-1 flex items-center justify-between text-xs text-neutral-400">
            <span>Swab charges</span>
          </div>
          <div className="flex gap-2">
            {Array.from({ length: MAX_CHARGES }, (_, i) => (
              <span
                key={i}
                className={`h-3 w-3 rounded-full border ${
                  i < charges
                    ? "border-amber-300 bg-amber-400"
                    : "border-neutral-700 bg-neutral-800"
                }`}
              />
            ))}
          </div>
        </div>

        <div>
          <div className="mb-1 flex justify-between text-xs text-neutral-400">
            <span>Pile refresh</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded bg-neutral-800">
            <div
              className="h-full bg-red-500 transition-all"
              style={{ width: `${pilePct}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BrickOrBite() {
  return (
    <GameShell
      gameId={GAME.id}
      gameTitle={GAME.title}
      sku={GAME.sku}
      categoryLabel={GAME.categoryLabel}
      winDetail={GAME.winDetail}
      loseDetail={GAME.loseDetail}
      instructions="Swab the pile before the streak gives it away. You have 3 swabs — they refill over time. The whole pile refreshes on a timer: any brick dust you didn't catch in time still counts against you."
    >
      <BrickOrBitePlay />
    </GameShell>
  );
}
