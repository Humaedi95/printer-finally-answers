// SPDX-License-Identifier: MIT
// The Printer Finally Answers — the office printer's comeback, one line.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "ERROR 0x4A: I have printed 12,847 pages for you. This is the first one you have ever read.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
