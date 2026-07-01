"use client";

import { useEffect, useState } from "react";
import NavBar from "@/components/NavBar";
import { getRegionTally } from "@/lib/leaderboardStore";
import { getProfile, wave1Progress, hasWave1Milestone } from "@/lib/profileStore";
import { GAMES_CATALOG } from "@/lib/gamesCatalog";
import { PlayerProfile } from "@/lib/types";

const DISCOVERY_BOX_MILESTONES = [10, 25, 50, 100];

export default function CommunityPage() {
  const [tally, setTally] = useState<Record<string, number>>({});
  const [profile, setProfile] = useState<PlayerProfile | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time client-only localStorage read, avoids SSR/hydration mismatch
    setTally(getRegionTally());
    setProfile(getProfile());
  }, []);

  const totalCleared = Object.values(tally).reduce((sum, n) => sum + n, 0);
  const nextMilestone = DISCOVERY_BOX_MILESTONES.find((m) => m > totalCleared);
  const lastMilestone = [...DISCOVERY_BOX_MILESTONES].reverse().find((m) => m <= totalCleared);
  const wave1Games = GAMES_CATALOG.filter((g) => g.wave === 1);
  const progress = profile ? wave1Progress(profile) : { cleared: 0, total: wave1Games.length };
  const milestoneHit = profile ? hasWave1Milestone(profile) : false;

  const sortedRegions = Object.entries(tally).sort((a, b) => b[1] - a[1]);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <NavBar />
      <main className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="mb-1 text-2xl font-bold">Community</h1>
        <p className="mb-8 text-sm text-neutral-400">
          Every cleared batch across every game adds to your region&apos;s tally.
        </p>

        <section className="mb-8 rounded-lg border border-neutral-800 bg-neutral-900 p-5">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-widest text-neutral-500">
            Your Wave 1 Progress
          </h2>
          {profile && profile.name ? (
            <>
              <p className="mb-2 text-neutral-300">
                {profile.name} · {profile.region} — {progress.cleared}/{progress.total} Wave 1 batches
                cleared
              </p>
              <div className="h-2 w-full overflow-hidden rounded bg-neutral-800">
                <div
                  className="h-full bg-amber-400 transition-all"
                  style={{ width: `${(progress.cleared / progress.total) * 100}%` }}
                />
              </div>
              {milestoneHit && (
                <p className="mt-3 text-sm font-semibold text-amber-300">
                  Wave 1 fully cleared — your bonus coupon code is waiting on the win ticket.
                </p>
              )}
            </>
          ) : (
            <p className="text-neutral-500">Clear a batch and submit your name to start tracking progress.</p>
          )}
        </section>

        <section className="mb-8 rounded-lg border border-neutral-800 bg-neutral-900 p-5">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-widest text-neutral-500">
            Regional Reward Tally
          </h2>
          <p className="mb-4 text-neutral-300">
            {totalCleared} batches cleared across all regions.{" "}
            {nextMilestone
              ? `${nextMilestone - totalCleared} more unlocks the next free Assorted Discovery Box.`
              : "All milestones unlocked."}
          </p>
          {lastMilestone && (
            <p className="mb-4 text-sm text-emerald-400">
              Milestone reached: {lastMilestone} batches — free Assorted Discovery Box unlocked for the
              community.
            </p>
          )}
          {sortedRegions.length === 0 ? (
            <p className="text-neutral-500">No regional data yet.</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {sortedRegions.map(([region, count]) => (
                <li key={region} className="flex justify-between border-b border-neutral-900 pb-1">
                  <span>{region}</span>
                  <span className="font-mono text-amber-300">{count}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
