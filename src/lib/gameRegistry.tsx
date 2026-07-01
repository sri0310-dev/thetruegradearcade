import { ComponentType } from "react";
import GradingLine from "@/components/games/GradingLine";
import TheCloudTest from "@/components/games/TheCloudTest";
import TheWinnow from "@/components/games/TheWinnow";
import BrickOrBite from "@/components/games/BrickOrBite";
import GrassSeedSort from "@/components/games/GrassSeedSort";
import OneOfTheseSeedsIsLying from "@/components/games/OneOfTheseSeedsIsLying";
import TheBleedTest from "@/components/games/TheBleedTest";
import TheWipeTest from "@/components/games/TheWipeTest";
import TheBranStrip from "@/components/games/TheBranStrip";

/** Populated as each game component is built; missing slugs 404 via notFound(). */
export const GAME_COMPONENTS: Record<string, ComponentType> = {
  "grading-line": GradingLine,
  "the-cloud-test": TheCloudTest,
  "the-winnow": TheWinnow,
  "brick-or-bite": BrickOrBite,
  "grass-seed-sort": GrassSeedSort,
  "one-of-these-seeds-is-lying": OneOfTheseSeedsIsLying,
  "the-bleed-test": TheBleedTest,
  "the-wipe-test": TheWipeTest,
  "the-bran-strip": TheBranStrip,
};
