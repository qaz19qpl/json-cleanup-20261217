# JSON Cleanup Sprint

[![make.fun competition](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/qaz19qpl/json-cleanup-20261217/rank.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/qaz19qpl/json-cleanup-20261217/reward.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Entry for the [JSON Cleanup Sprint: One Program, Perfect Output](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88) competition on [make.fun](https://make.fun).

`main.ts` writes the judged program to `/output/entry.txt`: a Node.js 22,
standard-library-only JavaScript program that reads a JSON array of objects
from stdin, keeps the first record for each `id`, sorts the survivors by
ascending numeric `id` (negatives and large safe integers handled
numerically), and writes the resulting JSON array to stdout with every field
preserved.

The judged program makes one pass with a `Map` to index the first record per
id (later duplicates are dropped, and `-0`/`0` count as the same id), then
sorts by direct numeric comparison, so it stays linear-plus-sort on large
inputs and never modifies a record.
