import Link from "next/link";
import { GameCatalogEntry } from "@/lib/types";

export default function ArcadeCabinet({ game }: { game: GameCatalogEntry }) {
  const content = (
    <div
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-lg border p-4 transition ${
        game.available
          ? "border-neutral-800 bg-neutral-900 hover:border-amber-400/60 hover:bg-neutral-800"
          : "border-neutral-800/60 bg-neutral-900/40 opacity-60"
      }`}
    >
      <div
        className="absolute inset-x-0 top-0 h-1"
        style={{ backgroundColor: game.color, opacity: game.available ? 1 : 0.3 }}
      />
      <div>
        <div className="mb-1 flex items-center justify-between text-[10px] uppercase tracking-widest text-neutral-500">
          <span>Wave {game.wave}</span>
          {!game.available && <span className="rounded bg-neutral-800 px-2 py-0.5">Coming Soon</span>}
        </div>
        <h3 className="text-xl font-bold uppercase tracking-tight text-neutral-100">
          {game.commodity}
        </h3>
        <p className="italic text-sm text-neutral-400">{game.title}</p>
        <p className="mt-2 text-sm text-neutral-400">{game.tagline}</p>
      </div>
      {game.available && (
        <span className="mt-4 text-xs font-semibold text-amber-300 group-hover:text-amber-200">
          Play →
        </span>
      )}
    </div>
  );

  if (!game.available) {
    return <div className="cursor-not-allowed">{content}</div>;
  }

  return (
    <Link href={`/games/${game.slug}`} className="block h-full">
      {content}
    </Link>
  );
}
