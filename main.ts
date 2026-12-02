// Two Stars — entrypoint that writes the one-liner to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Two stars: the free trial was childhood, the subscription is bills, back pain, and pretending to like meetings.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${[...line].length} chars`);
