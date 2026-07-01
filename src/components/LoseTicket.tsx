"use client";

import { useState } from "react";

interface LoseTicketProps {
  categoryLabel: string;
  loseDetail: string;
  onRetry: () => void;
}

export default function LoseTicket({ categoryLabel, loseDetail, onRetry }: LoseTicketProps) {
  const [ticketId] = useState(() => Math.floor(Math.random() * 90000 + 10000));
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 p-4">
      <div className="w-full max-w-md border-2 border-dashed border-neutral-500 bg-neutral-900 p-6 text-neutral-100 shadow-2xl">
        <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-widest text-neutral-400">
          <span>Batch Rejected</span>
          <span>QC-{ticketId}</span>
        </div>
        <h2 className="mb-2 text-xl font-bold text-red-400">Batch Failed</h2>
        <p className="mb-1 text-neutral-200">
          Yeah — this is basically what ships in most {categoryLabel}s on a shelf near you. Nobody checked
          either.
        </p>
        <p className="mb-6 text-sm text-neutral-400">{loseDetail}</p>
        <button
          onClick={onRetry}
          className="w-full rounded bg-red-600 py-2 font-semibold text-white transition hover:bg-red-500"
        >
          Retry Batch
        </button>
      </div>
    </div>
  );
}
