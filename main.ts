// Placard from 3026 — Fly Swatter, c. 2021
// Writes one museum wall card, a single sentence, to /output/entry.txt.
// No network, no external assets: the text is a literal in this file,
// so the program reproduces the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Fly swatter, plastic, c. 2021: it struck forty times each summer and hit once, gift of the farmer who kept the tally in chalk on the kitchen wall.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
