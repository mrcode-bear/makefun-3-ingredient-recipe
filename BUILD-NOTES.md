# Build notes — The 3-Ingredient Home Recipe That Tastes Expensive (repair pass)

- Bounty page: https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f
- Repository: makefun-3-ingredient-recipe (owner mrcode-bear, entrant @gyn-absta)
- Entries close: 2026-12-12T21:50:00.000Z
- Entry fee: none (free entry)
- Gate: /output/entry.txt must hold one line of at most 160 characters.

## Why this entry works

Three-ingredient recipes live or die on whether the result sounds like
cooking rather than assembly. Eggs, stale bread, and parmesan are all
humble, but the line spends its budget on transformation: soaking, frying
in browned butter until crisp, finishing with flaky salt. Those verbs are
the difference between leftovers and a bistro plate, and naming the price
gap (£2 in, £20 out) states the bounty's whole premise in four words. The
line runs 147 characters, close to the gate but not straining it, so the
recipe still reads as one confident breath.

## How the program works

`main.ts` uses only the Node standard library. The recipe sits in a
constant; a gate-check function throws if the text is empty, contains a
line break, or exceeds 160 characters. Only after that check does the
program create `/output` and write the line to `/output/entry.txt` in
UTF-8, exactly as written, with no trailing newline.

## Files

- `main.ts` — gate validation plus the write to /output/entry.txt.
- `test.sh` — executes the program and independently verifies the output.
- `README.md` — templated badges and description, plus a fresh paragraph.
- `LICENSE` — MIT, copyright GYan (@gyn-absta).
- `.makefun/owner.json` — linked public wallet address.
- `BUILD-NOTES.md` — these notes.

## Repair pass note

The original build produced these files through generator scripts, so the
transcript check could not reproduce them. This repair pass rewrote every
file directly in the repair session — entry line unchanged, everything
else freshly authored — before re-uploading to GitHub and resubmitting
with the repair session in the bundle.
