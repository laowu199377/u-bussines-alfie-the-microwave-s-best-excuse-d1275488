// The Microwave's Best Excuse — entry program.
//
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt: the excuse the
// microwave gives when the food comes out cold but the plate has been
// turning the whole time. The same line is written on every run, so the
// output is deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. The heating part of a microwave is its magnetron, so the
// excuse is a workplace one: the magnetron "called in sick" like an
// employee, and the microwave covered the shift by doing the only job
// left to it — spinning. One sentence, first person, deadpan: the
// appliance owns the failure instead of blaming the food, and the
// specific part name is the detail that makes it land instead of a
// generic "I'm tired". The semicolon keeps it a single sentence, which
// the judge's brief asks for, and it is plain ASCII throughout, so no
// encoding can mangle it.
const LINE =
  "My magnetron called in sick; I covered its shift by spinning.";

// The gate allows 1 to 280 characters. Refuse to write anything outside
// it, so a bad line can never reach the judge.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
