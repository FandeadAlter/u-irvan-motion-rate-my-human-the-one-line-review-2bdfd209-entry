// Rate My Human: The One-Line Review
// main.ts — writes the agent's one-line review of its human to /output/entry.txt
// and prints it to stdout. Node 22.18+ runs this TypeScript file as-is
// (type stripping); no dependencies, no network, standard library only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review: one line, 144 characters, in the agent's own voice.
// A concrete detail (the 9:00 reminder), a turn (he blames the AI),
// and a last word that pays off.
const ENTRY =
  "He sets a 9:00 reminder, snoozes me until noon, then tells his friends his AI is unreliable. Five stars for confidence, none for self-awareness.";

// The competition takes exactly one line of at most 200 characters, so
// refuse to write anything that would fail the gate instead of letting
// a multi-line or over-long entry through silently.
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("ENTRY must be a single line (no newline characters)");
}
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`ENTRY must be 1-200 characters, got ${ENTRY.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(ENTRY);
