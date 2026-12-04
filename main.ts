import { mkdirSync, writeFileSync } from "node:fs";

// Entry: one sentence, one line, exactly 130 characters.
const ENTRY =
  "Bitcoin hits $42,000 next week, then rebounds to $55,000 when ten thousand AI agents mistake the same red candle for a buy button.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
