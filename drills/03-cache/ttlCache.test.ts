import { beforeEach, describe, expect, it } from "vitest";
import { TtlCache } from "./src/ttlCache";

let time = 0;
const now = () => time;
beforeEach(() => {
  time = 0;
});

describe("TTL (existing)", () => {
  it("returns values until they expire", () => {
    const cache = new TtlCache<string, number>({ ttlMs: 100, now });
    cache.set("a", 1);
    time = 99;
    expect(cache.get("a")).toBe(1);
    time = 100;
    expect(cache.get("a")).toBeUndefined();
  });

  it("does not count expired entries in size", () => {
    const cache = new TtlCache<string, number>({ ttlMs: 100, now });
    cache.set("a", 1);
    time = 50;
    cache.set("b", 2);
    time = 100;
    expect(cache.size).toBe(1);
  });
});

describe("LRU eviction", () => {
  it("evicts the least recently used entry past maxEntries", () => {
    const cache = new TtlCache<string, number>({ ttlMs: 1000, maxEntries: 2, now });
    cache.set("a", 1);
    cache.set("b", 2);
    cache.set("c", 3);
    expect(cache.has("a")).toBe(false);
    expect(cache.get("b")).toBe(2);
    expect(cache.get("c")).toBe(3);
  });

  it("treats get as a use", () => {
    const cache = new TtlCache<string, number>({ ttlMs: 1000, maxEntries: 2, now });
    cache.set("a", 1);
    cache.set("b", 2);
    cache.get("a");
    cache.set("c", 3);
    expect(cache.has("a")).toBe(true);
    expect(cache.has("b")).toBe(false);
  });

  it("overwriting an existing key does not evict others", () => {
    const cache = new TtlCache<string, number>({ ttlMs: 1000, maxEntries: 2, now });
    cache.set("a", 1);
    cache.set("b", 2);
    cache.set("a", 10);
    expect(cache.size).toBe(2);
    expect(cache.get("a")).toBe(10);
    expect(cache.get("b")).toBe(2);
  });
});
