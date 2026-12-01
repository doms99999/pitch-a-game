// Pitch a Game in One Line — entry writer.
// Writes the one-line game pitch to entry.txt in the grader's output dir.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Overcast: you play the weather in a farming sim, and the farmers have started leaving you offerings and threats.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
