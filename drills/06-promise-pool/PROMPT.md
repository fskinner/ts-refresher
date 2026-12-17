# Drill 06: Promise pool

A nightly job generates thumbnails by running one async job per image. It currently runs them one at a time and takes hours. Running everything at once overwhelms the image service.

## Starter code

`src/jobs.ts` has `runAll(jobs)`, which runs a list of job functions sequentially and returns their results in order.

## Task

Add `runPool(jobs, concurrency)`:

- At most `concurrency` jobs are running at any moment. Start new ones as soon as a slot frees up.
- Results come back in **input order**, regardless of completion order.
- If any job rejects, `runPool` rejects with that error and starts **no further jobs**. Jobs already running are left to settle.
- `concurrency` must be an integer `>= 1`, otherwise `runPool` rejects with a `RangeError`. An empty job list resolves to `[]`.

Existing tests must keep passing.

## Check your work

`npm test -- 06-`
