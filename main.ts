import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, gate 1-120 chars. No alarm clock, no traffic: he showed up,
// just to the wrong room, and stayed proud of it for nine full minutes.
const line =
  "I joined the wrong meeting link and sat there confidently for nine minutes before anyone noticed, including me.";

if (line.length < 1 || line.length > 120) {
  throw new Error(`entry length ${line.length} outside gate 1-120`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${line.length} chars)`);
