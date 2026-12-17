# Drill 04: Rate limiter

Your public API throttles clients per API key. Support is getting tickets: clients say they get blocked slightly too long, and bursts at a window edge behave oddly.

## Starter code

`src/rateLimiter.ts` has a fixed-window limiter. `allow(key)` returns whether this request is permitted. The window for a key starts at that key's first request. The clock is injectable through `now`.

## Task

1. **Fix the bug.** A client allowed `limit` requests starting at time `t` should get a fresh window at exactly `t + windowMs`. The current behaviour is off by one at the boundary. The visible test shows it.
2. **Add a sliding window mode.** Add an optional `mode: "fixed" | "sliding"` to the options, defaulting to `"fixed"`. In `"sliding"` mode, at most `limit` allowed requests may fall within any rolling window of `windowMs`. A request at time `t` is counted against allowed requests with timestamp `> t - windowMs`. Rejected requests do **not** count against the limit.

Keys are independent in both modes. Existing tests must keep passing.

## Check your work

`npm test -- 04-`
