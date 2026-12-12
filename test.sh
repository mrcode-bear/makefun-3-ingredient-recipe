#!/bin/sh
# Repair-pass gate test for makefun-3-ingredient-recipe.
# Executes main.ts, then verifies /output/entry.txt as UTF-8 text holding
# one line of at most 160 characters with no trailing newline.
set -eu
cd "$(dirname "$0")"
node main.ts
python3 - <<'PY'
from pathlib import Path

data = Path("/output/entry.txt").read_bytes()
line = data.decode("utf-8")
if not line:
    raise SystemExit("entry file is empty")
if "\n" in line or "\r" in line:
    raise SystemExit("recipe line contains a line break")
if len(line) > 160:
    raise SystemExit(f"recipe is {len(line)} chars; gate allows 160")
print(f"entry ({len(line)}/160 chars): {line}")
print("GATE PASS")
PY
