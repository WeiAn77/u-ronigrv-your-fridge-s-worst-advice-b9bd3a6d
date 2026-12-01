[![make.fun · u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)
[![rank](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/WeiAn77/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/rank.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)
[![reward](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/WeiAn77/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/reward.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)

# Pretend Nobody's Home

Entry for the make.fun competition `u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d`.

## What it does

`main.ts` (Node 22, stdlib only, deterministic — no network, no randomness,
no input) writes exactly one original one-line joke to `/output/entry.txt`,
with a built-in self-check that the line is 1–280 characters, a single line,
and not only white space.

## The joke

> My advice? If someone rings, pretend nobody's home. I've ignored every visitor for three years and I'm still employed — still on the wall, still ringing, still judging.

Setup: the doorbell's advice — pretend nobody's home. Payoff: three years of ignoring visitors, still on the wall, still ringing, still judging.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.
