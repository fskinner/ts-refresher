import { describe, expect, it, vi } from "vitest";
import { getJson, HttpError, type Fetcher } from "./src/httpClient";

const ok = (body: unknown) => ({ status: 200, body });

describe("existing behaviour", () => {
  it("returns the body on success", async () => {
    const fetcher: Fetcher = async () => ok({ a: 1 });
    await expect(getJson("/x", fetcher)).resolves.toEqual({ a: 1 });
  });

  it("throws HttpError on 4xx/5xx", async () => {
    const fetcher: Fetcher = async () => ({ status: 404, body: null });
    await expect(getJson("/x", fetcher)).rejects.toBeInstanceOf(HttpError);
  });
});

describe("retry", () => {
  it("retries a 503 and eventually succeeds", async () => {
    const fetcher = vi
      .fn<Fetcher>()
      .mockResolvedValueOnce({ status: 503, body: null })
      .mockResolvedValueOnce(ok("done"));
    const sleep = vi.fn(async () => {});
    await expect(getJson("/x", fetcher, { sleep, random: () => 1 })).resolves.toBe("done");
    expect(fetcher).toHaveBeenCalledTimes(2);
    expect(sleep).toHaveBeenCalledTimes(1);
  });

  it("does not retry a 404", async () => {
    const fetcher = vi.fn<Fetcher>().mockResolvedValue({ status: 404, body: null });
    const sleep = vi.fn(async () => {});
    await expect(getJson("/x", fetcher, { sleep })).rejects.toBeInstanceOf(HttpError);
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it("backs off exponentially with jitter", async () => {
    const fetcher = vi.fn<Fetcher>().mockRejectedValue(new Error("network"));
    const sleep = vi.fn(async () => {});
    await expect(
      getJson("/x", fetcher, { retries: 3, baseDelayMs: 100, sleep, random: () => 1 }),
    ).rejects.toThrow("network");
    expect(sleep.mock.calls.map((c) => c[0])).toEqual([100, 200, 400]);
    expect(fetcher).toHaveBeenCalledTimes(4);
  });
});
