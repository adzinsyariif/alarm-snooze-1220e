import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The alarm clock's one text after the fifth snooze.
// Revised: deadpan verdict stacking last night's promise, the blanket,
// the 9am meeting, and the cold floor into one losing negotiation.
const line =
  "Fifth snooze. Last night's 'gym at dawn, new me' lost to the blanket; your 9am gets the old you, still negotiating with the cold floor.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
