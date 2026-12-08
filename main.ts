// One Bold Line: Crypto and AI Predictions for 2027
// Writes a single bold prediction for crypto and AI in 2027 to
// /output/entry.txt. The prediction is a fixed string: the entry is
// the line itself, so the program is deterministic by construction —
// the same output on every run, byte for byte.
//
// The line commits to one concrete, checkable outcome: a frontier
// model issuing its own token in 2027, with a named date (4 March
// 2027), a raise size ($2B), a raise speed (11 minutes), and a first
// spend ($40M) — and ends on the reversal that the token's first
// money goes to lawyers arguing it is not a security at all.
// Brief checklist: one line, 1-200 chars, crypto AND AI, bold and
// specific, no hedge, no list, no slogan.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "On 4 March 2027, GPT-6 launches its own token, raises $2B in 11 minutes, and spends its first $40M on lawyers to prove it is not a security.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (PREDICTION.length < 1 || PREDICTION.length > 200 || PREDICTION.trim().length === 0) {
  throw new Error(`prediction must be 1-200 characters, got ${PREDICTION.length}`);
}
if (PREDICTION.includes("\n")) {
  throw new Error("prediction must be a single line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PREDICTION, "utf8");
