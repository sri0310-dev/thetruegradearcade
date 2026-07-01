"use client";

import { useEffect, useState } from "react";
import NavBar from "@/components/NavBar";
import { getTopEntries } from "@/lib/leaderboardStore";
import { LeaderboardEntry } from "@/lib/types";

export default function LeaderboardPage() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time client-only localStorage read, avoids SSR/hydration mismatch
    setEntries(getTopEntries(50));
  }, []);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <NavBar />
      <main className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="mb-1 text-2xl font-bold">Shared Leaderboard</h1>
        <p className="mb-6 text-sm text-neutral-400">
          Cross-game — this is &quot;you graded the line,&quot; not &quot;you&apos;re good at one game.&quot;
        </p>

        {entries.length === 0 ? (
          <p className="text-neutral-500">No batches cleared yet. Go clear one.</p>
        ) : (
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-neutral-800 text-left text-neutral-500">
                <th className="py-2 pr-4">#</th>
                <th className="py-2 pr-4">Name</th>
                <th className="py-2 pr-4">Region</th>
                <th className="py-2 pr-4">Game</th>
                <th className="py-2 pr-4">Score</th>
                <th className="py-2 pr-4">Accuracy</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry, i) => (
                <tr key={entry.id} className="border-b border-neutral-900">
                  <td className="py-2 pr-4 text-neutral-500">{i + 1}</td>
                  <td className="py-2 pr-4 font-semibold">{entry.name}</td>
                  <td className="py-2 pr-4 text-neutral-400">{entry.region}</td>
                  <td className="py-2 pr-4 text-neutral-400">{entry.gameTitle}</td>
                  <td className="py-2 pr-4 font-mono text-amber-300">{entry.score}</td>
                  <td className="py-2 pr-4 font-mono text-emerald-400">{entry.accuracy}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </main>
    </div>
  );
}
