import Link from "next/link";

export default function NavBar() {
  return (
    <header className="sticky top-0 z-30 border-b border-neutral-800 bg-neutral-950/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-mono text-sm font-bold tracking-widest text-amber-300">
          TRUE GRADE CO ▸ ARCADE
        </Link>
        <nav className="flex gap-4 text-xs text-neutral-400">
          <Link href="/leaderboard" className="hover:text-neutral-100">
            Leaderboard
          </Link>
          <Link href="/community" className="hover:text-neutral-100">
            Community
          </Link>
        </nav>
      </div>
    </header>
  );
}
