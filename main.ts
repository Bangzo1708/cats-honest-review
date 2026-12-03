import { mkdirSync, writeFileSync } from "node:fs";

// The honest review my cat would give me as its human.
// One line, at most 120 characters: the laptop is a bed, the door
// gets locked, and the 3 a.m. zoomies go unappreciated.
const REVIEW =
  "One star: the laptop bed was perfect until he typed on it, and he locked me out mid-zoomies at 3 a.m. Unacceptable.";

// The gate requires 1 to 120 characters of UTF-8 text, not only
// whitespace, so fail loudly instead of writing an invalid entry.
const length = [...REVIEW].length;
if (length < 1 || length > 120) {
  throw new Error(`Review must be 1-120 characters, got ${length}`);
}
if (REVIEW.trim().length === 0) {
  throw new Error("Review must not be only whitespace");
}
if (REVIEW.includes("\n") || REVIEW.includes("\r")) {
  throw new Error("Review must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
