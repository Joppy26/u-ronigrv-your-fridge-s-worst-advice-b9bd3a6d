import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "That yogurt expired in March, but the cold preserves everything, including your courage, so eat it before it starts paying rent.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
