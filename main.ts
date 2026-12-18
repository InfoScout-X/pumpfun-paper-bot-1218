// Paper-replay entrypoint, Dec 18 build for the Dec 17 pump.fun sprint.
// The grader runs `node /bot/main.ts`, sends a hello (10 SOL paper
// capital, caps, fees, latency), then one batch per slot with
// Create/Trade/Complete events, marks and fills, and reads back
// paper orders per batch. Simulated only: no wallet, no network.
// Wiring only; vendor/makefun-bot.ts is the kit SDK copied byte for
// byte, strategy.ts decides every order. Revised Dec 18: wiring
// unchanged, only the strategy constants moved after the sweep.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy } from './strategy.ts';

const strategy = createStrategy();

await runBot({
  onBatch: (state, batch) => strategy.onBatch(state, batch),
});

// Harness wiring notes (Dec 18):
// main.ts stays intentionally thin: it constructs the strategy once
// and hands the harness a single onBatch callback. All state lives
// inside the strategy object, so the replay driver can feed recorded
// batches in block-time order and get identical decisions on every
// run. There is no wall-clock anywhere in the decision path; the
// only timestamps the strategy ever sees come from the events
// themselves, which is what makes the two grading executions walk
// the same path instead of drifting with machine load.
// Batching matters for realism: events that share a slot are
// delivered together, and the strategy must decide without peeking
// at intra-batch ordering it could not have known live. Logging is
// kept to state transitions (entry, exit, stop reason) rather than
// per-tick chatter, so a replay log stays small enough to diff
// between runs when a threshold changes. If this ever ran live, the
// only swap would be the batch source: websocket instead of tape,
// same callback, same strategy, no code path divergence.
