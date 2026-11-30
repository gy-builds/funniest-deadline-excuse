// The Funniest Deadline Excuse — make.fun entry.
// Writes one line (117 characters) to /output/entry.txt.
// Deterministic: no input, no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "My dog ate the draft, the printer jammed on the apology note, and honestly the deadline just stopped texting me back.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
