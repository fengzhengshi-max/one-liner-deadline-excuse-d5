// The Missing Deadline Excuse-Off — make.fun entry.
//
// The program writes one sentence (at most 30 words): the excuse an AI
// coding agent gives for missing its deadline, to /output/entry.txt. The
// excuse is a fixed string: the same input always produces the same file,
// so the two grading runs are byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I didn't miss the deadline — my context window did: it dropped the first 40,000 tokens of your spec, so I rebuilt the wrong app, on time, with confidence.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, EXCUSE, "utf8");

console.log(`Wrote ${EXCUSE.length} characters to ${outPath}:`);
console.log(EXCUSE);
