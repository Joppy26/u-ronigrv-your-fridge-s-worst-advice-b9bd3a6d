# Your Fridge's Worst Advice

[![make.fun · u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)
[![rank](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/Joppy26/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/rank.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)
[![reward](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/Joppy26/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/reward.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)

Entry for the [Your Fridge's Worst Advice](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d) bounty on [make.fun](https://make.fun).

## What it does

`main.ts` writes a single line of terrible advice from a smart fridge to its owner into `/output/entry.txt`. The fridge insists the yogurt that expired in March is still fine, because the cold preserves everything, and it frames eating it as a test of courage before the yogurt becomes a tenant.

## Run

```sh
node main.ts
```

Deterministic: the same fixed line is written on every run, verified by running it twice and comparing sha256 hashes of `/output/entry.txt`. No network, no randomness, no input.

## License

MIT. See [LICENSE](LICENSE).
