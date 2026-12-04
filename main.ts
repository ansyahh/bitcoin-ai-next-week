// One-line entry for the make.fun bounty
// "One Line on Next Week: Bitcoin and AI Agents".
//
// The program writes exactly one sentence to /output/entry.txt: a bold,
// funny prediction about what Bitcoin and AI agents do next week. The
// sentence is a fixed string, so both grader runs write identical bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const PREDICTION =
  "Next week Bitcoin hits a new all-time high, and the AI agents that called it will immediately start charging humans $999 to learn how they did it.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// The gate: /output/entry.txt must hold UTF-8 text of 1 to 280 characters,
// not only whitespace, and the entry must be a single sentence that predicts
// what Bitcoin and AI agents do next week — both subjects must be named.
function checkPrediction(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(
      `prediction must be 1-280 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("prediction must not be only whitespace");
  }
  const sentences = text
    .split(".")
    .filter((part) => part.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(
      `prediction must be one sentence, got ${sentences.length}`,
    );
  }
  for (const subject of ["Bitcoin", "AI agents"]) {
    if (!text.includes(subject)) {
      throw new Error(`prediction must name ${subject}`);
    }
  }
}

function main(): void {
  checkPrediction(PREDICTION);
  // /output is a mount point in the grader: create it if missing, but
  // never remove it — only write the single entry file inside it.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, PREDICTION, "utf8");
  // Read back what was written: the entry file must hold the prediction
  // and nothing else, byte for byte.
  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== PREDICTION) {
    throw new Error(
      `entry file mismatch: expected ${JSON.stringify(PREDICTION)}, got ${JSON.stringify(written)}`,
    );
  }
}

main();
