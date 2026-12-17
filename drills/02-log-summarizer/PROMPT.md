# Drill 02: Log summarizer

Your service writes plain-text logs, and an on-call dashboard summarizes them. A newly onboarded service logs JSON lines instead, and the team wants an error-rate view.

## Starter code

`src/logs.ts` parses the text format `2024-03-01T12:00:03Z ERROR payments Card declined for order 123` through `parseLine`, `parseLogs` and `countByLevel`. Malformed lines are skipped.

## Task

1. Make `parseLine` accept a second format as well, JSON lines such as
   `{"ts":1709294403,"level":"error","svc":"payments","msg":"Card declined"}`.
   `ts` is epoch **seconds**, and `level` is lowercase and must be normalised to the uppercase `Level`. Invalid JSON, a missing field, or an unknown level returns `null`.
2. Add `errorsPerWindow(entries, windowMinutes)`, which returns a `Map<string, number>` of `ERROR` entries per time window. The key is the window start as an ISO string. Windows are aligned to multiples of `windowMinutes` since the Unix epoch. Keys iterate in ascending order, and windows with no errors are omitted.

Existing tests must keep passing.

## Check your work

`npm test -- 02-`
