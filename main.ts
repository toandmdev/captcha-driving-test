// Funniest CAPTCHA One-Liner. Writes one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "So sorry, one more crosswalk. This one isn't for security. I have my driving test on Friday.";

// The gate: UTF-8 text of 1 to 200 characters, not only white space.
const chars = [...line].length;
if (chars < 1 || chars > 200 || line.trim() === "") {
  throw new Error(`entry must be 1-200 non-blank characters, got ${chars}`);
}

const outDir = process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${chars} chars`);
