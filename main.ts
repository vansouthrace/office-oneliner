import { mkdirSync, writeFileSync } from "node:fs";

// The Office One-Liner Open — entry: one office joke, 1-280 chars.
const joke =
  "I brought my own mug to work so nobody steals it. It's the only thing in this office with job security.";

// The gate requires 1-280 UTF-8 characters; refuse to write an invalid entry.
if (joke.length < 1 || joke.length > 280) {
  throw new Error(`Joke is ${joke.length} characters, must be 1-280.`);
}

const outFile = process.env.OUTPUT_FILE ?? `${process.env.OUTPUT_DIR ?? "/output"}/entry.txt`;
const outDir = outFile.slice(0, outFile.lastIndexOf("/")) || ".";

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, joke, "utf8");
console.log(`Wrote ${joke.length} characters to ${outFile}`);
