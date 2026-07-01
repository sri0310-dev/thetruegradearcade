import { GameCatalogEntry } from "./types";

/**
 * All nine cabinets are shipped playable in this build. `available` is kept as a
 * per-entry flag (not derived from `wave`) so a staggered production rollout can
 * flip individual cabinets back to "Coming Soon" later without touching the games.
 */
export const GAMES_CATALOG: GameCatalogEntry[] = [
  {
    id: "grading-line",
    slug: "grading-line",
    title: "The Grading Line",
    commodity: "Cashews",
    sku: "Cashews (W240 Everyday / W180 Festive)",
    wave: 1,
    available: true,
    tagline: "Tap the impurity before it hits the grade line.",
    mechanic:
      "Conveyor belt, three lanes — tap stone, broken kernel, mold, and shell fragment before they reach the grade line.",
    realTell:
      "Stone, broken kernel, mold, and shell fragment sorting — the same visual-sort logic as Hectar's Eclipse grading.",
    categoryLabel: "cashew tin",
    winDetail:
      "Zero stone. Zero shell fragment. Zero mold. That's Eclipse-grade, kernel by kernel.",
    loseDetail:
      "A shell fragment and a stone made it past the line. Most packers never look twice.",
    color: "#c99a4b",
  },
  {
    id: "brick-or-bite",
    slug: "brick-or-bite",
    title: "Brick or Bite",
    commodity: "Red Dry Chilli",
    sku: "Red Dry Chilli",
    wave: 1,
    available: true,
    tagline: "Swab the pile before the streak gives it away.",
    mechanic:
      "Swab a ground-chilli pile with a wetted cotton tip — genuine chilli stains evenly, brick dust and Sudan dye leave a gritty or unnaturally bright streak.",
    realTell:
      "Even colour bleed vs. streaky/gritty residue — the actual swab test regulators use.",
    categoryLabel: "ground chilli tin",
    winDetail:
      "Zero brick dust. Zero Sudan dye. Whole-pod sourcing means there was nothing to mill in the first place.",
    loseDetail:
      "A gritty brick-dust streak sat in that pile the whole time. Nobody swabbed it before it shipped.",
    color: "#b3311c",
  },
  {
    id: "grass-seed-sort",
    slug: "grass-seed-sort",
    title: "The Grass Seed Sort",
    commodity: "Cumin",
    sku: "Cumin",
    wave: 2,
    available: true,
    tagline: "Catch the straight impostor among the curved ridges.",
    mechanic:
      "A tray of jeera streams past at speed — tap the subtly duller, straighter grass-seed impostors among the curved, ridged real seeds.",
    realTell:
      "Genuine cumin has a visible central ridge and slight curve; grass-seed substitutes are straighter and flatter.",
    categoryLabel: "jeera pack",
    winDetail: "Purity ≥99%. That's not a rounding error, that's the whole spec.",
    loseDetail:
      "A run of dyed grass seed slipped through, straight and flat. Nobody was zooming in.",
    color: "#8a7327",
  },
  {
    id: "the-winnow",
    slug: "the-winnow",
    title: "The Winnow",
    commodity: "Coriander",
    sku: "Coriander",
    wave: 2,
    available: true,
    tagline: "Tilt the tray — blow off the chaff, keep the seed.",
    mechanic:
      "Drag-and-tilt winnowing tray — tilt to blow chaff and husk off the top while keeping seed in the tray. Too aggressive loses good seed, too gentle leaves husk weighing the batch down.",
    realTell:
      "Husk-weighting is a genuine, common seed-category fraud — you pay seed price for husk weight.",
    categoryLabel: "coriander seed batch",
    winDetail: "Husk under 2%. You paid for seed, you got seed.",
    loseDetail:
      "Husk weight sat above spec the whole tray. You paid seed price for chaff.",
    color: "#7c9c4a",
  },
  {
    id: "seeds-is-lying",
    slug: "one-of-these-seeds-is-lying",
    title: "One of These Seeds Is Lying",
    commodity: "Black Pepper",
    sku: "Black Pepper",
    wave: 2,
    available: true,
    tagline: "Spot the flat, wrinkled impostor in the round stream.",
    mechanic:
      "A tray of round peppercorns streams past with papaya seeds mixed in — tap the flatter, slightly wrinkled papaya seeds before they pass.",
    realTell: "The oldest, most recognizable pepper fraud in the book.",
    categoryLabel: "pepper tin",
    winDetail:
      "Zero papaya seed. Bulk density checked. That's Malabar pepper, not Malabar-and-filler.",
    loseDetail:
      "Three papaya seeds made it into your pepper. Most packers never look.",
    color: "#2b2320",
  },
  {
    id: "the-bleed-test",
    slug: "the-bleed-test",
    title: "The Bleed Test",
    commodity: "Toor Dal",
    sku: "Toor Dal",
    wave: 1,
    available: true,
    tagline: "Soak the sample. Watch what leaks into the water.",
    mechanic:
      "Soak a dal sample in a glass of water and watch in real time — adulterated/dyed dal bleeds colour into the water within seconds, genuine unpolished dal doesn't.",
    realTell: "Kesari dal blending and artificial yellow dye — visible, and almost hypnotic to watch resolve.",
    categoryLabel: "toor dal bag",
    winDetail: "No bleed. No Kesari dal. Unpolished means nothing to hide behind.",
    loseDetail:
      "That glass turned yellow in four seconds flat. Kesari dye, and nobody soaked a sample to check.",
    color: "#e0a52c",
  },
  {
    id: "the-cloud-test",
    slug: "the-cloud-test",
    title: "The Cloud Test",
    commodity: "Cold-Pressed Sesame Oil",
    sku: "Cold-Pressed Sesame Oil",
    wave: 1,
    available: true,
    tagline: "Chill the glass. Clear stays clear.",
    mechanic:
      "Pour oil into a chilled glass — pure cold-pressed sesame oil stays clear as it cools, oil cut with cheaper refined oil clouds up. Call each sample pass/fail before time runs out.",
    realTell: "A genuine at-home purity check anyone can run tonight.",
    categoryLabel: "bottle of sesame oil",
    winDetail: "No clouding. No cut with refined oil. That's what cold-pressed actually means.",
    loseDetail:
      "That sample clouded over at the 8-second mark. Cut with refined oil, and nobody chilled a glass to notice.",
    color: "#d9c05a",
  },
  {
    id: "the-wipe-test",
    slug: "the-wipe-test",
    title: "The Wipe Test",
    commodity: "Organic Rice",
    sku: "Organic Rice",
    wave: 3,
    available: true,
    tagline: "Rub the grain. Clean fingers or chalky residue?",
    mechanic:
      "Rub a rice sample between two fingers before it reaches the pack line — polished/talc-coated grains leave a visible white residue, genuine grain doesn't.",
    realTell:
      "Talc/glucose polishing is a real, common rice-category fraud that also masks old or lower-grade stock.",
    categoryLabel: "bag of rice",
    winDetail:
      "No polish residue. No old-crop blended with new. Organic-certified, batch to batch.",
    loseDetail:
      "That batch left a chalky white residue on the wipe. Talc-polished, and nobody rubbed a sample first.",
    color: "#e8e2c8",
  },
  {
    id: "the-bran-strip",
    slug: "the-bran-strip",
    title: "The Bran Strip",
    commodity: "Atta",
    sku: "Atta & Organic Wheat Flour",
    wave: 1,
    available: true,
    tagline: "Shake the sieve — chalky flour falls through too clean, too fast.",
    mechanic:
      "Shake a sieve on-screen — fine white maida/chalk-cut flour falls through fast, genuine whole-wheat flour with bran and germ intact moves slower and visibly textured. Tap out anything that falls through too clean and too fast.",
    realTell: "Maida and chalk-powder cutting is the actual mechanism behind cheap, artificially-white atta.",
    categoryLabel: "bag of atta",
    winDetail: "No maida cut. No chalk. Just wheat — that's the whole everyday standard.",
    loseDetail:
      "That fall-through was too fine, too fast. Chalk-cut flour, and nobody shook a sieve to check.",
    color: "#d8b877",
    modes: [
      {
        id: "atta",
        label: "Atta (Everyday)",
        commodity: "Atta",
        categoryLabel: "bag of atta",
        winDetail: "No maida cut. No chalk. Just wheat — that's the whole everyday standard.",
        loseDetail:
          "That fall-through was too fine, too fast. Chalk-cut flour, and nobody shook a sieve to check.",
      },
      {
        id: "organic",
        label: "Organic Wheat Flour (Table/Festive)",
        commodity: "Organic Wheat Flour",
        categoryLabel: "bag of organic wheat flour",
        winDetail:
          "Zero cross-batch contamination, certified organic, stone-ground. That's the Table-grade version of the same honesty.",
        loseDetail:
          "A non-organic batch cross-contaminated the run. Table-grade demands a cleaner line than that.",
      },
    ],
  },
];

export function getGameBySlug(slug: string): GameCatalogEntry | undefined {
  return GAMES_CATALOG.find((g) => g.slug === slug);
}
