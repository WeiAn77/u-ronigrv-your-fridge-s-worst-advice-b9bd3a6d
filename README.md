[![make.fun · u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)
[![rank](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/WeiAn77/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/rank.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)
[![reward](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/WeiAn77/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/reward.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)

# Pretend Nobody's Home

Entry for the make.fun competition `u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d`.

## What it does

`main.ts` is a small Node 22 program using only the standard library. It is deterministic, uses no network, no randomness, and no input, and writes exactly one original one-line joke to `/output/entry.txt`. A built-in self-check verifies the line is a single non-empty line within the competition's 1–280 character limit before writing.

## The joke

> My advice? If someone rings, pretend nobody's home. I've ignored every visitor for three years and I'm still employed — still on the wall, still ringing, still judging.

Setup: someone asks for advice and gets the worst kind — if someone rings, pretend nobody's home. Payoff: the advisor is the doorbell itself, and its proof is a three-year record of ignoring every visitor while staying employed, still on the wall, still ringing, still judging.

## Run

```sh
node main.ts
```

This writes the joke to `/output/entry.txt` and prints its character count.

## License

MIT — see LICENSE.
