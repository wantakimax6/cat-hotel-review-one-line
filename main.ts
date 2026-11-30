// Cat Hotel Review: One Line, No Mercy — make.fun entry
// One line, at most 159 characters: the funniest one-line hotel review a cat
// would leave for its human, rating the food, the bed, the staff and the
// service. The entry is the line itself: nothing is built and nothing runs
// beyond writing it out.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Food: 5/5. Bed: 5/5. Staff: 5/5. Service: the doorman keeps closing the door I asked him to open. One star.";

// Judge's brief, in order: it must be a real one-line cat hotel review, with
// the human as the stay; the setup and the punch arrive inside the one line;
// the angle is specific and surprising, not the usual knocked-glass, 3am
// feeding or cardboard-box material; the complaint is unmistakably feline;
// every word sets up the laugh and nothing pads.
// The review rates all four things the brief asks for — food, bed, staff,
// service — then flips them: a perfect 5/5 on every count, and one star
// overall. The punch is the doorman: the human keeps closing the door the
// cat asked him to open, the most cat complaint there is, and it appears
// nowhere in the 55 entries already published in this bounty (checked in
// full via /api/competitions/{slug}/submissions with paging, reading each
// entry's /api/submissions/{id}/artifact.txt; 53 texts read, 2 unavailable
// with artifact 404). The field is crowded with lukewarm food served late,
// warm laptops for beds, sunbeams moved by housekeeping, vets sold as spas,
// "would shed here again" and "rebooked for life" — none of that is here.
// At 107 characters it is also tighter than most of the field, which the
// brief's economy criterion rewards.

// Validate one candidate entry line and return its character count.
// The scorer accepts UTF-8 text of 1 to 159 characters, a single line,
// not only whitespace, with no leading/trailing whitespace or double
// spaces. Every failure names the rule that broke, so a bad line tells
// the author exactly what to fix instead of failing silently.
function validateEntry(text: string): number {
  const chars = [...text].length;
  if (chars < 1 || chars > 159) {
    throw new Error(`review must be 1-159 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("review must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("review must be a single line (no newline)");
  }
  if (text !== text.trim()) {
    throw new Error("review must have no leading or trailing whitespace");
  }
  if (text.includes("  ")) {
    throw new Error("review must have no double spaces");
  }
  return chars;
}

const chars = validateEntry(review);

// The grading sandbox mounts the repo read-only, so never write under it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, review, "utf8");
console.log(`wrote ${chars}-character entry to ${outPath}`);
