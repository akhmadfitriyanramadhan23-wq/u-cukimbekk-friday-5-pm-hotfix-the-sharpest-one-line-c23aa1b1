// Friday 5 PM Hotfix — one sharp commit line to /output/entry.txt.
// Node 22 stdlib only, deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "fix: revert the Friday 4:58 deploy that double-charged checkout and froze the payment queue";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
