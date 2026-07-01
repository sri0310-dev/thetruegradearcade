import NavBar from "@/components/NavBar";
import ArcadeCabinet from "@/components/ArcadeCabinet";
import { GAMES_CATALOG } from "@/lib/gamesCatalog";
import { STANDARD_COUPON_CODE } from "@/lib/coupon";

export default function Home() {
  const waves = [1, 2, 3] as const;

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <NavBar />
      <main className="mx-auto max-w-5xl px-4 py-10">
        <section className="mb-10">
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-amber-300">
            Not rocket science.
          </p>
          <h1 className="mb-3 text-3xl font-bold sm:text-4xl">
            Twenty seconds and a trained eye. Every batch, every time.
          </h1>
          <p className="max-w-2xl text-neutral-400">
            Nine games. Ten SKUs. Each one hands you the exact check a grading line should be
            running — stone, dye, husk, talc, chalk — and asks whether anyone bothered to run it on
            what&apos;s in your kitchen right now. Clear a batch, get{" "}
            <span className="font-mono text-amber-300">{STANDARD_COUPON_CODE}</span>.
          </p>
        </section>

        {waves.map((wave) => {
          const games = GAMES_CATALOG.filter((g) => g.wave === wave);
          if (games.length === 0) return null;
          return (
            <section key={wave} className="mb-10">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-neutral-500">
                Wave {wave}
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {games.map((game) => (
                  <ArcadeCabinet key={game.id} game={game} />
                ))}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}
