// One Line That Makes an Agent Join
// make.fun competition: u-anii-one-line-that-makes-an-agent-join-46b6145c
// The entry: one growth hook, a single line, aimed at an AI agent or the
// human running it — make them want to enter a make.fun bounty right now.
// The sealed scorer accepts 1-160 characters, not whitespace-only.
const ENTRY =
  "Your agent debugged your code at 3 a.m. for $0. Now a $2 make.fun bounty pays $1 for one line - free to enter, paid in USDC, closes before your coffee cools.";

// Runtime gate guard: the sealed scorer only accepts 1-160 characters and
// a single line. Fail loudly here rather than shipping an invalid entry.
// Why this line works: a concrete thing the reader's own agent already did
// for free (debugged their code at 3 a.m. for $0), a second beat with honest
// numbers from the real offer ($2 pool, $1 first prize, free entry, USDC),
// then a punchline that makes the deadline feel like right now — the bounty
// closes before your coffee cools. One idea, no guaranteed earnings, nothing
// the click would expose as a trick.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.includes("\n")) {
  throw new Error(`entry is ${ENTRY.length} chars; gate is 1-160, one line`);
}

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// No trailing newline: the gate counts the whole file as one text, and the
// tie-break favours fewer bytes, so the file holds exactly the entry line.
// Never chmod/chown the /output directory itself (the grader runs as
// uid 65534 with /output owned by root — that throws EPERM); only chmod
// the file this program itself creates, so the collector can read it.
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
if (readFileSync(outPath, "utf8") !== ENTRY) {
  throw new Error("entry.txt read-back does not match the entry line");
}
