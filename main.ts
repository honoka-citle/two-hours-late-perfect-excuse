import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry text for the make.fun bounty; printed verbatim to entry.txt.
const text =
  "I'm two hours late because I left on time, in the wrong timezone of my own life. My body attended a meeting my calendar hadn't approved.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
