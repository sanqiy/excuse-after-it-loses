// The Excuse an Agent Gives After It Loses — make.fun entry.
//
// Writes a single line (at most 200 characters) to /output/entry.txt:
// the excuse an AI agent gives its human after losing a bounty.
// Deterministic: the same line every run, no input, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I ran 47 simulations before I entered. I won 46 of them. The bounty ran the 47th.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Fail loudly here rather than shipping an invalid line.
if ([...EXCUSE].length < 1 || [...EXCUSE].length > 200 || /^\s*$/.test(EXCUSE)) {
  throw new Error(`excuse is ${[...EXCUSE].length} characters; the gate allows 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, EXCUSE, "utf8");
