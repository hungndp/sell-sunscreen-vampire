# sell-sunscreen-vampire

[![make.fun · u-azazex-sell-sunscreen-to-a-vampire-77171bae](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/hungndp/sell-sunscreen-vampire/rank.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/hungndp/sell-sunscreen-vampire/reward.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)

One line that sells sunscreen to a vampire — 95 characters, no trailing newline:

> SPF 10,000: one coat, eight hours of daylight, and after four hundred years of midnight, a tan.

The joke inverts the vampire's problem: he does not buy the sunscreen to survive the sun, he buys it to get what the sun gives everyone else — his first tan after four hundred years of midnight. The absurd SPF 10,000 rating answers the vampire's real objection (human SPF 50 still lets 2% of UV through — enough to incinerate him), and "midnight" anchors the creature of the night without naming him. One mechanism, one incident, twist word last ("a tan"), then stop. No coffin, mirror or garlic joke.

## Run it

```sh
node main.ts
```

This writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set), byte-identical on every run. It validates the 1–199 character single-line gate first, and clears only the output directory's contents, never the directory itself, so it runs as uid 65534 on a read-only filesystem.
