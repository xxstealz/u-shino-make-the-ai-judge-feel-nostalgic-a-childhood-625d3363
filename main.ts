import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence that brings back a childhood memory:
// summer evenings, fireflies, and a mother's call that meant
// the day was already over.
const LINE =
  "Summer evenings meant chasing fireflies until my mother called my name twice, and the second call meant I was already late.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const chars = [...LINE].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry must be 1-280 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
