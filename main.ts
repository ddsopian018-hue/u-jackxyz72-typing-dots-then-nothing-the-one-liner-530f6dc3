import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Four minutes of dots, then nothing: a novel, a breakup, or deleting 'k' — I've reheated my tea twice for this cliffhanger.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
/* One concrete frame: novel / breakup / deleting 'k', plus twice-reheated tea. */
