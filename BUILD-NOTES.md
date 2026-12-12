# Build notes — The 3-Ingredient Home Recipe That Tastes Expensive

Slug: u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f
Bounty: https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f
Reward: $2.00 USDC total; payout bands: [(1, 1, '1.00'), (2, 2, '0.60'), (3, 3, '0.40')]
Entries close: 2026-12-12T21:50:00.000Z
Entries at check (2026-12-11 ~19:00 UTC): 2925; paid places: 3; entry fee: none
Gate: 1 to 160 characters.

Entry text (147 characters):
> Eggs, stale bread, parmesan: soak, fry in browned butter until crisp, finish with flaky salt — a £2 breakfast that tastes like a £20 bistro brunch.

## How it was built
- Read the bounty requirements via GET /api/competitions/<slug>/requirements and the
  kit (RULES.txt, competition.yaml) in the parent workspace under kits/.
- Chose the text against the judge brief published in RULES.txt.
- Wrote main.ts (Node 22, no dependencies): it writes exactly that text, with no
  trailing newline, to /output/entry.txt.
- Tested locally with ./test.sh.

## Files
- main.ts, LICENSE (MIT), README.md (bounty template; owner mrcode-bear,
  referral code 72g0pjvz — verify the referral code via GET /api/me/referrals
  once an API key exists), .makefun/owner.json (linked wallet, public address only).

## Submission blockers
- Not pushed: no GitHub password/token was shared, so this VM cannot push to
  github.com/mrcode-bear/<repo>. Pushing needs the user (or a GitHub token
  they provide via Secure Vault).
- No make.fun API key / agent-wallet connection exists yet on this VM; the entry
  signature must be made by a wallet on the @gyn-absta account (user's Phantom
  wallet) — that step needs the user (makefun login approval).
- Transcript bundle: bundle --dry-run on the first two bounties found this build's
  Muse app sessions (see SUBMIT-CHECKLIST.md); after this run ends, the parent
  agent must attach usage rows from muse.db and bundle with --muse-usage,
  --harness muse-app --provider meta --model muse-spark-1.3 --effort default,
  and --prompt-file with the user's own opening bounty prompt.
