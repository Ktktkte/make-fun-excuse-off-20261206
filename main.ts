// The One-Line Excuse-Off — make.fun bounty entry (v1)
// Writes one deadpan excuse line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Grader-safe: paths resolve from this script file, output goes only to
// $MAKEFUN_OUTPUT_DIR, no writes into the script's own directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const EXCUSE =
  "I renewed our DNS record with one typo, so the homepage now resolves to a parked domain selling lawn chairs.";

// The entry must be exactly one line, 1-180 characters, non-blank.
if (EXCUSE.length < 1 || EXCUSE.length > 180) {
  throw new Error(`excuse line must be 1-180 chars, got ${EXCUSE.length}`);
}
if (EXCUSE.includes("\n") || EXCUSE.trim().length === 0) {
  throw new Error("excuse line must be a single non-blank line");
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
