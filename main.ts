// The One-Sentence Debugging Rule — u-makoyo-del-the-one-sentence-debugging-rule-b76110ed
// Writes the single debugging rule to /output/entry.txt (one line, <= 200 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const RULE =
  "When a call returns success but nothing changed, treat it as a failure: re-read the state it was supposed to change and fail loudly if it did not move.";

// The gate requires one line of 1-200 UTF-8 characters, no trailing newline,
// so enforce the limit here: a rule that drifted past 200 chars must fail
// loudly at build time instead of shipping an invalid entry.
if ([...RULE].length > 200 || RULE.includes("\n") || RULE.trim().length === 0) {
  throw new Error("rule violates the entry gate (must be 1 line, 1-200 chars)");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RULE, "utf8");
