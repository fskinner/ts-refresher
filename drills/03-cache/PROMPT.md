# Drill 03: Cache

Your API keeps recently fetched profiles in a small in-memory cache so it can skip database calls. It has been growing without bound in production.

## Starter code

`src/ttlCache.ts` has a `TtlCache` with a time-to-live per entry. The clock is injectable through `now`, so tests control time. An entry is expired once `now() >= expiresAt`, and expired entries are never returned or counted in `size`.

## Task

Add an optional `maxEntries` to the constructor options with **least-recently-used** eviction:

- When `set` would push the cache past `maxEntries`, evict the least recently used entry.
- `get` (on a hit) and `set` both count as a use. `has` does **not**.
- Setting an existing key refreshes both its recency and its TTL, and must not evict anything else.
- Expired entries should go before any live entry is evicted.
- With no `maxEntries`, the cache is unbounded, as before.

Existing tests must keep passing.

## Check your work

`npm test -- 03-`
