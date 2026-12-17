export interface RateLimiterOptions {
  /** Max requests allowed per window */
  limit: number;
  windowMs: number;
  /** Injectable clock, defaults to Date.now */
  now?: () => number;
}

interface Window {
  startedAt: number;
  count: number;
}

export class RateLimiter {
  private readonly windows = new Map<string, Window>();
  private readonly limit: number;
  private readonly windowMs: number;
  private readonly now: () => number;

  constructor(options: RateLimiterOptions) {
    this.limit = options.limit;
    this.windowMs = options.windowMs;
    this.now = options.now ?? Date.now;
  }

  allow(key: string): boolean {
    const t = this.now();
    let window = this.windows.get(key);

    if (!window || t - window.startedAt > this.windowMs) {
      window = { startedAt: t, count: 0 };
      this.windows.set(key, window);
    }

    if (window.count >= this.limit) return false;
    window.count++;
    return true;
  }
}
