import { describe, expect, it } from "vitest";
import { runAll, runPool, type Job } from "./src/jobs";

function deferred<T>() {
  let resolve!: (v: T) => void;
  let reject!: (e: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

const tick = () => new Promise((r) => setImmediate(r));

describe("runAll (existing)", () => {
  it("returns results in order", async () => {
    const jobs: Job<number>[] = [async () => 1, async () => 2];
    await expect(runAll(jobs)).resolves.toEqual([1, 2]);
  });
});

describe("runPool", () => {
  it("never exceeds the concurrency limit", async () => {
    let running = 0;
    let peak = 0;
    const jobs: Job<number>[] = Array.from({ length: 8 }, (_, i) => async () => {
      running++;
      peak = Math.max(peak, running);
      await tick();
      running--;
      return i;
    });
    const results = await runPool(jobs, 3);
    expect(peak).toBe(3);
    expect(results).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
  });

  it("preserves input order when jobs finish out of order", async () => {
    const d = [deferred<string>(), deferred<string>(), deferred<string>()];
    const pool = runPool(d.map((x) => () => x.promise), 3);
    d[2]!.resolve("c");
    d[0]!.resolve("a");
    d[1]!.resolve("b");
    await expect(pool).resolves.toEqual(["a", "b", "c"]);
  });

  it("rejects on the first failure and starts nothing new", async () => {
    let started = 0;
    const jobs: Job<number>[] = Array.from({ length: 5 }, (_, i) => async () => {
      started++;
      await tick();
      if (i === 0) throw new Error("boom");
      return i;
    });
    await expect(runPool(jobs, 2)).rejects.toThrow("boom");
    await tick();
    await tick();
    expect(started).toBe(2);
  });

  it("rejects an invalid concurrency", async () => {
    await expect(runPool([], 0)).rejects.toThrow(RangeError);
  });
});
