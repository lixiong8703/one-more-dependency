// Entry program for the make.fun bounty "Just One More Dependency".
// Zero dependencies, zero network, fully deterministic: it writes the one
// line from entry.ts to entry.txt in the output directory and self-checks
// the gate (UTF-8 text, 1 to 200 characters, a single line, not only
// white space) before writing anything.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { entry } from "./entry.ts";

const line = entry.trim();

if (line.length < 1 || line.length > 200) {
  throw new Error(`gate: entry must be 1-200 characters, got ${line.length}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("gate: entry must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("gate: entry must not be only white space");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`characters: ${line.length}`);
