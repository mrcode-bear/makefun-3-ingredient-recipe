// makefun-3-ingredient-recipe — repair pass, written directly in this session.
//
// This bounty wants one line: a three-ingredient home recipe that tastes
// far more expensive than it is. The program's whole job is to validate
// that line against the gate (160 characters maximum, single line) and
// write it to /output/entry.txt with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

// The gate's character ceiling for this recipe line.
const GATE_MAX = 160;

// Output location required by the bounty runner.
const OUTPUT_DIR = "/output";
const ENTRY_PATH = `${OUTPUT_DIR}/entry.txt`;

// Eggs, stale bread, parmesan — three ingredients, and the technique
// (browned butter, crisp edges, flaky salt) is what sells the price jump
// from a £2 breakfast to a £20 bistro brunch.
const RECIPE_LINE =
  "Eggs, stale bread, parmesan: soak, fry in browned butter until crisp, finish with flaky salt — a £2 breakfast that tastes like a £20 bistro brunch.";

/**
 * Check the recipe line the same way the sealed gate will: present, one
 * line only, and within the character budget. Any violation throws, so a
 * broken entry can never be written silently.
 */
function checkGate(text: string): void {
  if (!text.trim()) throw new Error("recipe line is empty");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("recipe must stay on one line");
  }
  if (text.length > GATE_MAX) {
    throw new Error(`recipe is ${text.length} chars; limit is ${GATE_MAX}`);
  }
}

checkGate(RECIPE_LINE);

// Make sure /output exists, then write the line byte-for-byte in UTF-8.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(ENTRY_PATH, RECIPE_LINE, "utf8");
