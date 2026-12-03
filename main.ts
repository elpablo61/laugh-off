import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The One-Line Laugh-Off — one funny line, written to /output/entry.txt.
// The line is fixed text: both grader runs must produce identical bytes.
const LINE =
  "At 3 a.m. my smoke alarm chirped once, and my dad, half asleep, whispered, 'Tell it we're not home.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Guard the gate ourselves: 1-200 chars, not only whitespace. Fail loudly
// rather than shipping an entry the sealed scorer would reject.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} chars`);
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
