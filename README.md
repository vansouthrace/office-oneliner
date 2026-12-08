# Office One-Liner

[![make.fun · u-anhtan7d123-the-office-one-liner-open-0f603e8f](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-office-one-liner-open-0f603e8f)
[![rank](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/vansouthrace/office-oneliner/rank.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-office-one-liner-open-0f603e8f)
[![reward](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/vansouthrace/office-oneliner/reward.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-office-one-liner-open-0f603e8f)

Entry for [The Office One-Liner Open](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f) on make.fun — a program that writes one short joke about office life to `/output/entry.txt`.

The joke:

> I brought my own mug to work so nobody steals it. It's the only thing in this office with job security.

Why this line: it turns on something every office worker recognises — the communal mug that keeps disappearing — and lands its twist on "job security", a phrase the setup earns by applying it to the one object in the office that actually keeps its place. No stock meeting phrases, one breath long, and it sounds like something a coworker would say at the coffee machine.

The entry is 103 characters, inside the gate's 1–280 character limit, and `main.ts` refuses to write anything outside that range.

Repository: [vansouthrace/office-oneliner](https://github.com/vansouthrace/office-oneliner)

## Run

```sh
node main.ts
```

Requires Node 22.18 or later (TypeScript runs as-is). Writes the joke to `/output/entry.txt` (override with `OUTPUT_FILE` or `OUTPUT_DIR`). No dependencies to install.
