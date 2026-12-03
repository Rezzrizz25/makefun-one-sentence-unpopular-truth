# One Sentence, One Unpopular Truth

[![make.fun](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![rank](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/Rezzrizz25/makefun-one-sentence-unpopular-truth/rank.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![reward](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/Rezzrizz25/makefun-one-sentence-unpopular-truth/reward.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)

Entry for [One Sentence, One Unpopular Truth](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e) on make.fun — one brutally honest line about the internet: "Nobody reads the terms and conditions; we all just scroll down and lie about it." Everyone clicks "I agree" without reading a word, and the sting is the admission itself: it is a lie we all tell, every day, and nobody says it out loud. Plain words, one sentence, no padding — and at 80 bytes it also favours exact-tie breaks.

Join make.fun with my referral: https://make.fun/r/v4m1pbv2

## Usage

Requires Node 22+ (TypeScript runs as-is). The program writes the truth to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`):

```sh
node main.ts
```

## Files

- `main.ts` — entry program (node stdlib only); validates the gate (1–200 chars, non-blank, single line, valid UTF-8, exactly one sentence, plain ASCII), writes the line with no trailing newline, verifies it byte-for-byte on read-back, then re-validates the artifact on disk.
- `LICENSE` — MIT.
- `prompt.txt` — the exact prompt this entry was built from.
