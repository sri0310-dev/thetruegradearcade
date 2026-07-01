"use client";

import { useEffect, useState } from "react";
import { useGameEngine, BASE_LIVES, LEVEL_CAP } from "@/lib/gameEngine";

export default function HUD({ commodity, gameTitle }: { commodity: string; gameTitle: string }) {
  const engine = useGameEngine();
  const [flash, setFlash] = useState(false);
  const [seenShakeToken, setSeenShakeToken] = useState(engine.shakeToken);

  if (engine.shakeToken !== seenShakeToken) {
    setSeenShakeToken(engine.shakeToken);
    if (engine.shakeToken !== 0) setFlash(true);
  }

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(false), 350);
    return () => clearTimeout(t);
  }, [flash]);

  return (
    <div
      className={`sticky top-0 z-30 border-b border-black/10 bg-neutral-950/95 px-4 py-3 text-white backdrop-blur transition-transform ${
        flash ? "animate-[shake_0.35s_ease-in-out]" : ""
      }`}
      style={flash ? { boxShadow: "inset 0 0 0 3px rgba(220,38,38,0.9)" } : undefined}
    >
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 text-sm">
        <span className="leading-tight">
          <span className="block font-bold uppercase tracking-tight">{commodity}</span>
          <span className="block text-xs italic text-neutral-400">{gameTitle}</span>
        </span>
        <div className="flex items-center gap-4">
          <span className="font-mono tabular-nums">
            Score <b>{engine.score}</b> / 400
          </span>
          <span className="flex items-center gap-1" aria-label={`${engine.lives} lives remaining`}>
            {Array.from({ length: BASE_LIVES }).map((_, i) => (
              <span key={i} className={i < engine.lives ? "text-red-500" : "text-neutral-700"}>
                ●
              </span>
            ))}
          </span>
          <span className="font-mono tabular-nums text-amber-400">
            Lvl {engine.level}/{LEVEL_CAP} · {engine.speedMultiplier.toFixed(2)}x
          </span>
          <span className="font-mono tabular-nums text-emerald-400">
            Eclipse-Verified Cut {engine.accuracy}%
          </span>
        </div>
      </div>
    </div>
  );
}
