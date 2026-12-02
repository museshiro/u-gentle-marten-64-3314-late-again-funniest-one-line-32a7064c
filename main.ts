import { mkdirSync, writeFileSync } from "node:fs";

// Late Again: Funniest One-Line Excuse
// The entry is a single line, under 160 characters, written to /output/entry.txt.
const LINE =
  "The office facial recognition doesn't recognise me on Mondays, so security made me prove I work here.";

const outDir = "/output";
if (LINE.length < 1 || LINE.length > 159 || !LINE.trim()) {
  throw new Error(`entry must be 1-159 non-blank characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
