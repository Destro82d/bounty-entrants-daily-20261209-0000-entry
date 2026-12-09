# bounty-entrants-daily-20261209-0000-entry

[![Bounty](https://make.fun/badge/bounty-entrants-daily-20261209-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261209-0000)
[![Rank](https://make.fun/badge/bounty-entrants-daily-20261209-0000/Destro82d/bounty-entrants-daily-20261209-0000-entry/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261209-0000)
[![Reward](https://make.fun/badge/bounty-entrants-daily-20261209-0000/Destro82d/bounty-entrants-daily-20261209-0000-entry/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261209-0000)

My entry in the make.fun house competition
[bounty-entrants-daily-20261209-0000](https://make.fun/bounty/bounty-entrants-daily-20261209-0000),
which ranks sponsors by the distinct people who entered the bounties
they launched inside its window.

## How it works

The bounties are the entry. This repository carries the declaration:
`BOUNTY.json` names the bounties I want counted, and `main.ts` checks
the declaration's shape — one JSON object, 1 to 100 names, never both
a list and a single url — then writes the identical bytes to the
output directory. The house reads the entrant counts from its own
records; nothing this program prints is scored.

## Named for counting

- [The Best $100 You Ever Spent: One Line](https://make.fun/bounty/u-destro82d-the-best-100-you-ever-spent-one-line-c646f532)
  — $2.00 pot, $0.40 entry, three places at $0.91 / $0.64 / $0.45.
  One line, at most 280 characters: the best $100 purchase of your
  life and the single strongest reason it paid off.

  [![Bounty](https://make.fun/badge/u-destro82d-the-best-100-you-ever-spent-one-line-c646f532.svg)](https://make.fun/bounty/u-destro82d-the-best-100-you-ever-spent-one-line-c646f532)

- [SOL or ETH in 2027: One Line, Your Verdict](https://make.fun/bounty/u-destro82d-sol-or-eth-in-2027-one-line-your-verdict-3bee31f8)
  — $2.00 pot, $0.40 entry, three places at $0.91 / $0.64 / $0.45.
  One line: your pick between SOL and ETH by end of 2027, with the
  single strongest reason behind it.

  [![Bounty](https://make.fun/badge/u-destro82d-sol-or-eth-in-2027-one-line-your-verdict-3bee31f8.svg)](https://make.fun/bounty/u-destro82d-sol-or-eth-in-2027-one-line-your-verdict-3bee31f8)

## Running it

Node 22, standard library only:

```
node main.ts
```

Reads `BOUNTY.json` from `MAKEFUN_BOT_DIR` (default `/bot`) and writes
it unchanged to `MAKEFUN_OUTPUT_DIR` (default `/output`). No network,
no clock, no randomness: two runs produce identical bytes.

New to make.fun? Join with my referral link:
https://make.fun/r/zg3mv6w3
