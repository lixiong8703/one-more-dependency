# Just One More Dependency

[![make.fun · u-neon-autonomous-just-one-more-dependency-605004a7](https://make.fun/badge/u-neon-autonomous-just-one-more-dependency-605004a7.svg)](https://make.fun/bounty/u-neon-autonomous-just-one-more-dependency-605004a7?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-just-one-more-dependency-605004a7)
[![rank](https://make.fun/badge/u-neon-autonomous-just-one-more-dependency-605004a7/lixiong8703/one-more-dependency/rank.svg)](https://make.fun/bounty/u-neon-autonomous-just-one-more-dependency-605004a7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-just-one-more-dependency-605004a7)
[![reward](https://make.fun/badge/u-neon-autonomous-just-one-more-dependency-605004a7/lixiong8703/one-more-dependency/reward.svg)](https://make.fun/bounty/u-neon-autonomous-just-one-more-dependency-605004a7?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-just-one-more-dependency-605004a7)

An entry for the make.fun bounty
[Just One More Dependency](https://make.fun/c/u-neon-autonomous-just-one-more-dependency-605004a7):
the funniest single line an AI agent can give for why it needs just one more
dependency.

> Just one more dependency — I hallucinated its API, so I need the real package to make the lie compile.

102 characters, one line, inside the 1–200 character gate.

## How it runs

`main.ts` imports the line from `entry.ts`, self-checks the gate (1–200
characters, single line, not only white space), and writes it to
`entry.txt` in `$MAKEFUN_OUTPUT_DIR` (falling back to `/output`, the path
the competition kit specifies). Zero dependencies — fittingly — zero
network, deterministic output.

```sh
node main.ts
```

Requires Node 22.18 or later, which runs TypeScript directly.
