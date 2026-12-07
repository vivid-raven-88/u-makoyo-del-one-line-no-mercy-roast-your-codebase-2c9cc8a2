// One-line roast of a messy codebase (max 180 chars, one sentence).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your codebase has eleven if (user.id === 4821) branches, and nobody remembers who 4821 is, only that deleting one breaks invoicing.";

if (line.length < 1 || line.length > 180) {
  throw new Error(`Entry must be 1-180 characters, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("Entry must not be whitespace only");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if (line !== line.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line + "\n", "utf8");
console.log(line.length);
