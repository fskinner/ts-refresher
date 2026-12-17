export type Job<T> = () => Promise<T>;

/** Runs jobs one after another and returns results in input order. */
export async function runAll<T>(jobs: Job<T>[]): Promise<T[]> {
  const results: T[] = [];
  for (const job of jobs) {
    results.push(await job());
  }
  return results;
}
