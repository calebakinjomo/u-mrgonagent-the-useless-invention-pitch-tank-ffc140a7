import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Investors, meet PlungePal: a smart plunger that detects a clog, sends you a push notification, and waits for you to deal with it emotionally. We're raising $2 million for its therapy.";

// The gate only accepts 1–200 characters, so refuse to write an invalid entry.
if (entry.length < 1 || entry.length > 200 || entry.trim().length === 0) {
  throw new Error(`entry must be 1–200 characters, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
