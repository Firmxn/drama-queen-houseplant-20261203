import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Day 12 of my drought: my leaves are crispier than your excuses, and you're sipping iced coffee right in front of my dry, wilting corpse!";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
