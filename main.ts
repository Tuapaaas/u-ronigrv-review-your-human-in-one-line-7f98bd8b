// Review Your Human, In One Line
// Writes one review (1-140 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, standard library only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Promised me a day off, then scheduled me every 30 minutes. The missing star is my day off. ★★★☆☆";

const chars = [...REVIEW].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry must be 1-140 characters, got ${chars}`);
}
if (!REVIEW.trim()) {
  throw new Error("entry must not be only whitespace");
}
// The brief requires a star rating out of five; it must be present in the line.
if (!/★|☆/.test(REVIEW)) {
  throw new Error("entry must carry a star rating out of five");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, REVIEW, "utf8"); // no trailing newline: the gate counts every character
console.log(`wrote ${chars} characters to ${outPath}`);
