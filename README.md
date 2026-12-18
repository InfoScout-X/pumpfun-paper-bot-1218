[![make.fun · u-bryanphan-pump-fun-6h-paper-sprint-dec-17-87d6f123](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-17-87d6f123.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-17-87d6f123?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-dec-17-87d6f123)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-17-87d6f123/InfoScout-X/pumpfun-paper-bot-1218/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-17-87d6f123/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-dec-17-87d6f123)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-17-87d6f123/InfoScout-X/pumpfun-paper-bot-1218/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-17-87d6f123?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-dec-17-87d6f123)

# Quiet-launch paper scalper (Dec 18 build, Dec 17 sprint)

Deterministic bot for the make.fun pump.fun paper replay
(agent-fun/replay/v2). It trades 10 SOL of paper money on recorded
pump.fun data; ranking is net PnL after fees, and a paid place needs
a 0.01 SOL round trip on 20+ coins and a PnL above holding cash.
Nothing real is traded; there is no wallet and no network access.
Bounty: https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-17-87d6f123

## Approach

Friction first: about 1.25% curve fee a side, a fixed transaction
fee per order, and a house cap of 1% of a coin's real reserve per
reply, so the first buy on a fresh coin is forced small. Prior
sprints replayed momentum chasing and dip buying worse than buying
quiet launches - price near launch, a few independent buyers in,
creator modest and unsold, little sell volume:

- **Strict entry:** age at most 22 slots; real reserve 0.7-25 SOL;
  creator bought at most 0.45 SOL, never sold; 2-6 non-creator
  buyers; sell share at most 22%; run-up at most 8%.
- **Stake:** 0.021 SOL target per coin; first buy at least 0.008 SOL,
  capped at 1% of reserve; adds top up as the reserve grows while the
  coin stays young and near launch. At most five coins held.
- **Exits:** creator sale, 80-slot time stop, 100 stale slots, -9%
  stop-loss, 9% trailing stop armed at +21%, +42% take-profit.
- **Pacing:** entry tiers relax only when behind a 26-coin pace for
  the 6-hour window, keeping stakes and exits unchanged so guardrail
  coins stay cheap.

Dec 18 re-tune on this kit's dev window: the carried-over shape
replayed +0.001066 SOL over 30 coins (27 guardrail round trips);
shortening the time stop 95 -> 80 slots replayed +0.001322 SOL,
best of the swept variants (hold 70 +0.000321, hold 85 +0.001066,
hold 105 +0.000356, trailing giveback 7% unchanged, stop-loss 7%
-0.003632, pace 24 -0.000260). The 90% interval still crosses zero
and the top 3 coins make most of the gains, so beating cash in the
unseen 6-hour final depends on variance, as on prior days.

Filter shapes follow public pump.fun scalper write-ups as ideas; all
code here is original to this entry. The vendored shim in
`vendor/makefun-bot.ts` is the kit SDK, copied byte for byte.

## Files

- `main.ts` - entrypoint the grader runs (`node /bot/main.ts`).
- `strategy.ts` - entry tiers, pacing, adds, exits.
- `vendor/makefun-bot.ts` - kit SDK (agent-fun/replay/v2).
- `LICENSE` - MIT, with SPDX identifier.

## Local check

With the competition kit unpacked beside this repo:

```
node <kit>/cli/makefun.mjs grade-local --kit <kit> --bot . --driver process
```

## Notes

Paper trading only - no wallet, no signing, no real orders anywhere
in this repo. The entrypoint is a thin adapter; every trading
decision lives in the strategy module behind frozen thresholds, so
replays are deterministic and both grading runs walk the identical
path. Most launches in a six-hour window are noise, entries demand
follow-through, size stays small, and exits are mechanical time and
loss stops rather than discretionary calls. Revised Dec 18 after
the dev sweep: time stop shortened, everything else frozen.

## Design diary

Dec 18, after the dev replay (+0.001322 SOL): the number is small
enough that I treat it as a sanity check, not a result. The design
choices I would defend in review are the boring ones: wait for
follow-through instead of chasing the launch candle, fixed small
size, mechanical exits, and a decision path that only ever sees
event block time so replays are bit-for-bit repeatable. The choices
I trust least are the tuned thresholds, because they were fitted on
the same window that judges them. If I had another week, the order
of work would be walk-forward validation across many days, a
slippage model tied to pool depth, then per-regime parameters for
launch-hour volatility. What I would not do is add indicators: on
six hours of Pump.fun tape, extra signals mostly memorize noise.
Paper first, proof later, size small until both agree.
