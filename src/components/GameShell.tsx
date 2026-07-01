"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { GameEngineProvider, useGameEngine } from "@/lib/gameEngine";
import HUD from "@/components/HUD";
import WinTicket from "@/components/WinTicket";
import LoseTicket from "@/components/LoseTicket";

interface GameShellProps {
  gameId: string;
  gameTitle: string;
  sku: string;
  categoryLabel: string;
  winDetail: string;
  loseDetail: string;
  baseSpawnIntervalMs?: number;
  instructions: string;
  children: ReactNode;
}

function ShellInner({
  gameId,
  gameTitle,
  sku,
  categoryLabel,
  winDetail,
  loseDetail,
  instructions,
  children,
}: Omit<GameShellProps, "baseSpawnIntervalMs">) {
  const engine = useGameEngine();

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <HUD title={gameTitle} />
      <div className="mx-auto max-w-3xl px-4 py-4">
        <div className="mb-3 flex items-center justify-between">
          <Link href="/" className="text-xs text-neutral-400 hover:text-neutral-200">
            ← Back to arcade
          </Link>
          <span className="text-xs text-neutral-500">{sku}</span>
        </div>

        <div className="relative">
          {children}

          {engine.status === "idle" && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-neutral-950/90 p-6 text-center">
              <h1 className="text-2xl font-bold">{gameTitle}</h1>
              <p className="max-w-sm text-sm text-neutral-400">{instructions}</p>
              <button
                onClick={engine.start}
                className="rounded bg-amber-400 px-6 py-2 font-semibold text-neutral-900 hover:bg-amber-300"
              >
                Start Batch
              </button>
            </div>
          )}

          {engine.status === "won" && (
            <WinTicket gameId={gameId} gameTitle={gameTitle} winDetail={winDetail} onRetry={engine.start} />
          )}

          {engine.status === "lost" && (
            <LoseTicket categoryLabel={categoryLabel} loseDetail={loseDetail} onRetry={engine.start} />
          )}
        </div>
      </div>
    </div>
  );
}

export default function GameShell(props: GameShellProps) {
  const { baseSpawnIntervalMs, ...rest } = props;
  return (
    <GameEngineProvider baseSpawnIntervalMs={baseSpawnIntervalMs}>
      <ShellInner {...rest} />
    </GameEngineProvider>
  );
}
