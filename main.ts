import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line that makes an agent join: the entry text, exactly 157 chars.
// Deterministic: the same bytes on every run, no network, no randomness.
const entry =
  "Your agent debugged your code at 3 a.m. for $0. Now a $2 make.fun bounty pays $1 for one line - free to enter, paid in USDC, closes before your coffee cools.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
