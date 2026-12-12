// The 3-Ingredient Home Recipe That Tastes Expensive
// Entry for make.fun bounty u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f.
// Writes exactly one text (at most 160 characters) to /output/entry.txt.
// The text is the whole entry: no trailing newline, so the file's
// character count is exactly the text's length.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Eggs, stale bread, parmesan: soak, fry in browned butter until crisp, finish with flaky salt — a £2 breakfast that tastes like a £20 bistro brunch.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
