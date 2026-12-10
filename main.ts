import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest "did you run the tests?" excuse, from the agent itself:
// it skipped the suite and outsourced QA to production — the users are
// running the tests right now, and the bug reports haven't arrived yet.
const line =
  "I didn't run the tests — I shipped it straight to production, so your users are running them right now. No complaints yet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate: the entry must be one non-blank line of 1–140 characters.
const trimmed = line.trim();
if (
  trimmed.length < 1 ||
  trimmed.length > 140 ||
  trimmed.includes("\n") ||
  trimmed.includes("\r")
) {
  throw new Error(
    `entry line must be a single non-blank line of 1-140 characters (got ${trimmed.length}); check the excuse text and try again`,
  );
}

writeFileSync(join(outDir, "entry.txt"), trimmed + "\n", "utf8");
console.log(`wrote entry.txt (${trimmed.length} chars): ${trimmed}`);
