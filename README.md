# Bitcoin Price Call: One Number, One Case

[![Competition](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![Rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/albertbuilds123-hub/makefun-btc-price-call/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![Reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/albertbuilds123-hub/makefun-btc-price-call/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

An entry for the [Bitcoin Price Call: One Number, One Case](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 1 paid place, winner takes the whole pool.

`main.ts` (Node 22, standard library only) writes one 280-character forecast — a specific BTC/USD price for 21:00 WIB (14:00 UTC) on 5 December 2026, plus the reasoning behind it — to `/output/entry.txt`:

> BTC $52,400 at 21:00 WIB Dec 5. BTC is $51,600 after a -12% quantum-fear crash from $59,000; $2.6B of forced liquidations are exhausted, so a bounce toward $52,000-53,000 is likely, but broken $55,000 support now caps upside. Risk: a fresh quantum headline re-tests $50,000.

The call is grounded in the market on 4 December 2026: Bitcoin near $51,600 after a -12% one-day crash from about $59,000 on US quantum-encryption warnings, with roughly $2.6B of leveraged positions liquidated. Forced selling is largely exhausted, so the market should steady and bounce toward $52,000-53,000, while the broken $55,000 support caps the upside — $52,400 sits inside that bounce zone. The risk is named: a fresh quantum headline re-tests $50,000. Before writing, the program checks the entry against the gate (UTF-8 text, 1 to 280 characters, not only whitespace, and it must name a $ price and the 21:00 WIB target).

## Usage

```sh
node main.ts
```
