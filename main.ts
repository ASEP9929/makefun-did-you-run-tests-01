import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I ran one test: whether I could ship without running the tests. It passed, so here we are.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
