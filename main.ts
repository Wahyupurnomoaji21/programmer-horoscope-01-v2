// Programmer Horoscope v2 — "Saturn in the House of Git Blame".
//
// The joke: git blame is supposed to name the villain, and this week it
// keeps naming you. The forecast is written like a real star-sign reading
// — Saturn, the stern planet, entering a house — and then the sentence
// walks the reader through three small reveals, each one tightening the
// noose: the cursed lines were written by you, then eighteen months ago,
// then on a Friday, the day every developer knows is for commits you
// will regret. The laugh is the self-own, not a disaster: nobody broke
// anything, the past version of you just left a present for the current
// one. Second person, one line, punchline in the final clause.
//
// Deliberately far from v1 (Venus, code review, emoji approval) and from
// the stock material the brief names: no Mercury retrograde, no CI, no
// deleted production database, no 3 a.m. hotfix, no coffee, no
// "works on my machine". Saturn, not Mercury; blame, not review; a
// Friday commit, not an emoji.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Saturn enters the house of git blame: every line you curse this week was written by you, eighteen months ago, on a Friday.";

const MAX_LENGTH = 159;

function findViolations(line: string): string[] {
  const violations: string[] = [];
  const length = Array.from(line).length;
  if (length === 0) {
    violations.push("line is empty");
  }
  if (length > MAX_LENGTH) {
    violations.push(`line is ${length} characters, over the ${MAX_LENGTH} limit`);
  }
  if (line.trim() !== line) {
    violations.push("line has leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    violations.push("line spans more than one line");
  }
  if (!/[A-Za-z]/.test(line)) {
    violations.push("line has no letters");
  }
  return violations;
}

function main(): void {
  const violations = findViolations(ENTRY);
  if (violations.length > 0) {
    throw new Error(`entry fails the one-line rule: ${violations.join("; ")}`);
  }
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "output");
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  console.log(`wrote ${target} (${Array.from(ENTRY).length} chars): ${ENTRY}`);
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
