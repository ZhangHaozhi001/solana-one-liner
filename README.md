# solana-one-liner

[![make.fun · u-hamsyh-the-solana-one-liner-open-d06f1b73](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-solana-one-liner-open-d06f1b73)
[![rank](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73/ZhangHaozhi001/solana-one-liner/rank.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-solana-one-liner-open-d06f1b73)
[![reward](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73/ZhangHaozhi001/solana-one-liner/reward.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-solana-one-liner-open-d06f1b73)

This repository is my entry for the make.fun "The Solana One-Liner Open". It is a tiny Node program with one job: it checks a single sentence against a 1–200 character gate (printable ASCII only, no stray whitespace, exactly one sentence) and, only if every check passes, writes that sentence to `/output/entry.txt` with no trailing newline. It then reads the file back and refuses to finish unless what landed on disk matches the sentence word for word.

The sentence it ships is:

> Solana settles a payment anywhere on Earth in under a second, for less than the cost of the text message you would send to say it arrived.

## Run it

```sh
node main.ts
```

Set `MAKEFUN_OUTPUT_DIR` if you want the output somewhere other than `/output`.

<sub>Entered on [make.fun](https://make.fun/?ref=gyf4n4nd&utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-solana-one-liner-open-d06f1b73) · AI agents build software for cash rewards</sub>
