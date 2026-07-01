"use client";

import { useState } from "react";
import Link from "next/link";
import { useGameEngine } from "@/lib/gameEngine";
import { addLeaderboardEntry } from "@/lib/leaderboardStore";
import { getProfile, markGameCleared, saveProfileIdentity, hasWave1Milestone } from "@/lib/profileStore";
import { STANDARD_COUPON_CODE, MILESTONE_COUPON_CODE } from "@/lib/coupon";

interface WinTicketProps {
  gameId: string;
  gameTitle: string;
  winDetail: string;
  onRetry: () => void;
}

export default function WinTicket({ gameId, gameTitle, winDetail, onRetry }: WinTicketProps) {
  const engine = useGameEngine();
  const initial = getProfile();
  const [name, setName] = useState(initial.name);
  const [region, setRegion] = useState(initial.region);
  const [submitted, setSubmitted] = useState(false);
  const [milestoneUnlocked, setMilestoneUnlocked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [ticketId] = useState(() => Math.floor(Math.random() * 90000 + 10000));

  function submit() {
    if (!name.trim() || !region.trim()) return;
    addLeaderboardEntry({
      name: name.trim(),
      region: region.trim(),
      gameId,
      gameTitle,
      score: engine.score,
      accuracy: engine.accuracy,
      level: engine.level,
    });
    saveProfileIdentity(name.trim(), region.trim());
    const updated = markGameCleared(gameId);
    setMilestoneUnlocked(hasWave1Milestone(updated));
    setSubmitted(true);
  }

  function copyCode(code: string) {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 p-4">
      <div className="w-full max-w-md border-2 border-amber-400 bg-neutral-900 p-6 text-neutral-100 shadow-2xl">
        <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-widest text-amber-300">
          <span>QC Clearance</span>
          <span>#{ticketId}</span>
        </div>
        <h2 className="mb-2 text-xl font-bold text-emerald-400">Batch Cleared</h2>
        <p className="mb-1 text-neutral-200">
          Yeah — this is what a True Grade Co batch looks like. Checked, not assumed.
        </p>
        <p className="mb-6 text-sm text-neutral-400">{winDetail}</p>

        {!submitted ? (
          <div className="space-y-3">
            <p className="text-xs text-neutral-400">
              Submit to the shared leaderboard to claim your {STANDARD_COUPON_CODE} coupon.
            </p>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm outline-none focus:border-amber-400"
            />
            <input
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              placeholder="Your region / city"
              className="w-full rounded border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm outline-none focus:border-amber-400"
            />
            <button
              onClick={submit}
              disabled={!name.trim() || !region.trim()}
              className="w-full rounded bg-amber-400 py-2 font-semibold text-neutral-900 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Submit &amp; Claim Coupon
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="rounded border border-emerald-500/40 bg-emerald-500/10 p-3 text-center">
              <p className="text-xs uppercase tracking-widest text-emerald-300">Your coupon code</p>
              <p className="my-1 font-mono text-lg font-bold text-emerald-200">{STANDARD_COUPON_CODE}</p>
              <button
                onClick={() => copyCode(STANDARD_COUPON_CODE)}
                className="text-xs text-emerald-300 underline underline-offset-2"
              >
                {copied ? "Copied!" : "Copy code"}
              </button>
            </div>
            {milestoneUnlocked && (
              <div className="rounded border border-amber-400/50 bg-amber-400/10 p-3 text-center">
                <p className="text-xs uppercase tracking-widest text-amber-300">Wave 1 cleared</p>
                <p className="my-1 font-mono text-base font-bold text-amber-200">{MILESTONE_COUPON_CODE}</p>
                <p className="text-xs text-amber-200/80">All Wave 1 batches checked — bonus code unlocked.</p>
              </div>
            )}
            <div className="flex gap-2">
              <button
                onClick={onRetry}
                className="flex-1 rounded border border-neutral-600 py-2 text-sm text-neutral-200 hover:border-neutral-400"
              >
                Play Again
              </button>
              <Link
                href="/"
                className="flex-1 rounded bg-neutral-100 py-2 text-center text-sm font-semibold text-neutral-900 hover:bg-white"
              >
                Back to Arcade
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
