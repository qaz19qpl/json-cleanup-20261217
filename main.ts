// Entry for the make.fun JSON Cleanup Sprint.
//
// The competition judges one text: the source code of a Node.js 22
// program that reads a JSON array of objects from stdin, keeps the
// first record for each id, sorts the survivors by ascending
// numeric id, and writes the resulting JSON array to stdout with
// every field preserved. This program writes that source code to
// /output/entry.txt.
//
// Design of the judged program:
// - One pass with a Map indexes the first record per id, so later
//   duplicates (even carrying different data) are dropped and the
//   scan stays linear on large inputs.
// - Map keys use SameValueZero, so -0 and 0 count as the same id.
// - Sorting compares ids directly instead of subtracting them,
//   which keeps negatives and large safe-integer ids in true
//   numeric order with no subtraction overflow at the extremes.
// - Records are never modified, so all fields survive as parsed,
//   and an empty input array yields an empty output array.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry: string = `// JSON cleanup: first record per id, sorted by id. Node 22, stdlib only.
import { readFileSync } from "node:fs";

// The input is one valid JSON array on stdin (possibly empty).
const input = readFileSync(0, "utf8").trim();
const records = input === "" ? [] : JSON.parse(input);

// One pass: keep the first record for each id, drop later
// duplicates whatever data they carry. Map keys treat -0
// and 0 as the same id, as numeric equality requires.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Numeric sort: negatives first, large safe-integer ids in
// true order. Direct comparison avoids subtraction overflow.
const survivors = [...firstById.values()];
survivors.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

// Records are untouched, so every field is preserved as parsed.
process.stdout.write(JSON.stringify(survivors) + "\\n");
`;

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
