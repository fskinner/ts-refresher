# ts-refresher

A Node + TypeScript refresher: nine self-paced **drills** for a backend-leaning technical screen. Each drill gives you working starter code and a task to change it, like real product work.

## How to use

1. Open `drills/NN-name/PROMPT.md` and read the scenario and task.
2. Edit `src/` in that drill. Don't edit the tests.
3. Run `npm test -- NN-` (for example `npm test -- 03-`) until the visible tests pass.
4. Ask Claude for a **review**. It runs the hidden edge-case tests against your solution and gives feedback.

Stuck? Ask for a nudge, which is a hint and never code.

| # | Drill | Practices |
|---|---|---|
| 01 | Order aggregation | `reduce`, `Map`, sorting |
| 02 | Log summarizer | parsing, `Map`, time windows |
| 03 | Cache | `Map` ordering, TTL, LRU |
| 04 | Rate limiter | bug fixing, sliding window |
| 05 | Retry | async errors, backoff |
| 06 | Promise pool | async concurrency |
| 07 | Express CRUD | REST, validation, error handling |
| 08 | List endpoint | pagination, filtering, sorting |
| 09 | Inventory | async races, atomicity |

Setup: `npm install`. `npm test` runs every visible test. The `hidden/` folder is gitignored and is for review only, so don't read it before you finish.
