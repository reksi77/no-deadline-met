// SPDX-License-Identifier: MIT
// One Line, No Deadline Met — a program that writes one single-line joke
// giving an excuse for a missed deadline to /output/entry.txt.
//
// The line: a kitchen mix-up. The deadline reminder went on the oven timer,
// so the lasagne came out perfect and the deadline came out late.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I set the deadline reminder on the oven timer by mistake, so the lasagne came out perfect and the deadline came out three days late.";

function gate(line: string): string | null {
  if (line.length === 0 || line.trim().length === 0) return "entry is empty";
  if (line.length > 200)
    return `entry is ${line.length} characters, over the 200 cap`;
  if (line.includes("\n") || line.includes("\r"))
    return "entry must be exactly one line";
  return null;
}

const problem = gate(LINE);
if (problem) {
  console.error(`gate failed: ${problem}`);
  process.exit(1);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${outPath}`);
