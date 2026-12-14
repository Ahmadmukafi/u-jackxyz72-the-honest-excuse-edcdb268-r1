import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: productivity theatre everywhere except the one reply that mattered.
const entry =
  "I opened it every morning, panicked, and answered easier emails to feel productive; my inbox is spotless, the deadline is the only thing I never replied to.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
