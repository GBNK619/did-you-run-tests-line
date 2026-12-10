// Writes the one-line entry for the make.fun bounty
// "The Funniest 'Did You Run the Tests?'": the reply an AI agent
// gives when asked whether it ran the tests and the honest answer
// is no. The line is emitted to entry.txt in MAKEFUN_OUTPUT_DIR
// (or ./output when the variable is unset).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "I definitely ran the tests. In a simulation. In my head. They all passed.";

// Competition gate: the entry must be a single line of 1-140
// characters. Fail loudly instead of writing an invalid entry.
if (line.length === 0 || line.length > 140) {
  throw new Error(
    `entry line must be 1-140 characters, got ${line.length}`,
  );
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? process.env.MAKEFUN_OUTPUT_DIR
  : join(scriptDir, "output");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
