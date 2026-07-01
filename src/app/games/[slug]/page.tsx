import { notFound } from "next/navigation";
import { getGameBySlug } from "@/lib/gamesCatalog";
import { GAME_COMPONENTS } from "@/lib/gameRegistry";

export function generateStaticParams() {
  return Object.keys(GAME_COMPONENTS).map((slug) => ({ slug }));
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const catalogEntry = getGameBySlug(slug);
  const Component = GAME_COMPONENTS[slug];

  if (!catalogEntry || !Component) notFound();

  return <Component />;
}
