import { describe, expect, it } from "vitest";
import {
  countByLevel,
  errorsPerWindow,
  parseLine,
  parseLogs,
} from "./src/logs";

describe("text format (existing)", () => {
  it("parses a line", () => {
    expect(
      parseLine("2024-03-01T12:00:03Z ERROR payments Card declined for order 123"),
    ).toEqual({
      timestamp: new Date("2024-03-01T12:00:03Z"),
      level: "ERROR",
      service: "payments",
      message: "Card declined for order 123",
    });
  });

  it("skips malformed lines", () => {
    const text = [
      "2024-03-01T12:00:03Z INFO api started",
      "garbage",
      "",
      "2024-03-01T12:00:04Z WARN api slow",
    ].join("\n");
    expect(parseLogs(text)).toHaveLength(2);
  });

  it("counts by level", () => {
    const entries = parseLogs(
      "2024-03-01T12:00:03Z INFO a x\n2024-03-01T12:00:04Z INFO a y\n2024-03-01T12:00:05Z ERROR a z",
    );
    expect(Object.fromEntries(countByLevel(entries))).toEqual({ INFO: 2, ERROR: 1 });
  });
});

describe("JSON format", () => {
  it("parses a JSON line", () => {
    expect(
      parseLine('{"ts":1709294403,"level":"error","svc":"payments","msg":"Card declined"}'),
    ).toEqual({
      timestamp: new Date(1709294403 * 1000),
      level: "ERROR",
      service: "payments",
      message: "Card declined",
    });
  });

  it("mixes both formats in one file", () => {
    const text = [
      "2024-03-01T12:00:03Z INFO api started",
      '{"ts":1709294403,"level":"warn","svc":"api","msg":"slow"}',
    ].join("\n");
    expect(parseLogs(text).map((e) => e.level)).toEqual(["INFO", "WARN"]);
  });
});

describe("errorsPerWindow", () => {
  it("counts only errors, per aligned window", () => {
    const entries = parseLogs(
      [
        "2024-03-01T12:01:00Z ERROR a x",
        "2024-03-01T12:04:59Z ERROR a x",
        "2024-03-01T12:05:00Z ERROR a x",
        "2024-03-01T12:05:10Z INFO a x",
      ].join("\n"),
    );
    expect(Object.fromEntries(errorsPerWindow(entries, 5))).toEqual({
      "2024-03-01T12:00:00.000Z": 2,
      "2024-03-01T12:05:00.000Z": 1,
    });
  });
});
