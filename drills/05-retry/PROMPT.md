# Drill 05: Retry with backoff

Your service calls a flaky upstream. Today any hiccup surfaces as a user-facing error.

## Starter code

`src/httpClient.ts` has `getJson(url, fetcher)`. The `fetcher` is injected so tests don't touch the network. It resolves to `{ status, body }` or rejects on network failure. A status of 400 or above throws `HttpError`.

## Task

Add an optional third argument to `getJson`:

```ts
{
  retries?: number;       // retries AFTER the first attempt, default 3
  baseDelayMs?: number;   // default 100
  maxDelayMs?: number;    // default 5000
  sleep?: (ms: number) => Promise<void>;  // default: real setTimeout
  random?: () => number;  // default: Math.random, returns [0, 1)
}
```

Rules:

- Retry on network errors (the fetcher rejects), on `HttpError` with status `>= 500`, and on `429`. Do **not** retry other 4xx.
- Before retry number `n` (counting from 0), wait `random() * min(maxDelayMs, baseDelayMs * 2 ** n)` through `sleep`. This is "full jitter".
- No sleep after the final failed attempt. After exhausting retries, throw the **last** error.
- A success on any attempt returns the body.

Existing tests must keep passing.

## Check your work

`npm test -- 05-`
