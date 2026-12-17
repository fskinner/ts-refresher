import { beforeEach, describe, expect, it } from "vitest";
import { RateLimiter } from "./src/rateLimiter";

let time = 0;
const now = () => time;
beforeEach(() => {
  time = 0;
});

describe("fixed window", () => {
  it("allows up to the limit then blocks", () => {
    const rl = new RateLimiter({ limit: 2, windowMs: 1000, now });
    expect(rl.allow("k")).toBe(true);
    expect(rl.allow("k")).toBe(true);
    expect(rl.allow("k")).toBe(false);
  });

  it("tracks keys independently", () => {
    const rl = new RateLimiter({ limit: 1, windowMs: 1000, now });
    expect(rl.allow("a")).toBe(true);
    expect(rl.allow("b")).toBe(true);
    expect(rl.allow("a")).toBe(false);
  });

  it("opens a fresh window exactly at startedAt + windowMs", () => {
    const rl = new RateLimiter({ limit: 1, windowMs: 1000, now });
    expect(rl.allow("k")).toBe(true);
    time = 999;
    expect(rl.allow("k")).toBe(false);
    time = 1000;
    expect(rl.allow("k")).toBe(true);
  });
});

describe("sliding window", () => {
  it("does not allow a burst across a window edge", () => {
    const rl = new RateLimiter({ limit: 2, windowMs: 1000, mode: "sliding", now });
    time = 900;
    expect(rl.allow("k")).toBe(true);
    expect(rl.allow("k")).toBe(true);
    time = 1100;
    expect(rl.allow("k")).toBe(false);
    time = 1900;
    expect(rl.allow("k")).toBe(true);
  });

  it("does not count rejected requests", () => {
    const rl = new RateLimiter({ limit: 1, windowMs: 1000, mode: "sliding", now });
    expect(rl.allow("k")).toBe(true);
    time = 500;
    expect(rl.allow("k")).toBe(false);
    time = 1000;
    expect(rl.allow("k")).toBe(true);
  });
});
