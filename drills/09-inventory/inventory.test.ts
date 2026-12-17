import { describe, expect, it } from "vitest";
import {
  InMemoryStockStore,
  InsufficientStockError,
  InventoryService,
} from "./src/inventory";

describe("existing behaviour", () => {
  it("reserves stock one call at a time", async () => {
    const store = new InMemoryStockStore({ A: 2 });
    const service = new InventoryService(store);
    await service.reserve("A", 1);
    await service.reserve("A", 1);
    await expect(service.reserve("A", 1)).rejects.toBeInstanceOf(InsufficientStockError);
    expect(await store.getStock("A")).toBe(0);
  });
});

describe("concurrency", () => {
  it("never oversells the last unit", async () => {
    const store = new InMemoryStockStore({ A: 1 });
    const service = new InventoryService(store);
    const results = await Promise.allSettled([service.reserve("A", 1), service.reserve("A", 1)]);
    expect(results.filter((r) => r.status === "fulfilled")).toHaveLength(1);
    expect(await store.getStock("A")).toBe(0);
  });

  it("does not serialise different SKUs", async () => {
    const store = new InMemoryStockStore({ A: 1, B: 1 });
    const service = new InventoryService(store);
    await Promise.all([service.reserve("A", 1), service.reserve("B", 1)]);
    expect(store.maxInFlight).toBeGreaterThan(1);
  });

  it("rejects a non-positive quantity", async () => {
    const service = new InventoryService(new InMemoryStockStore({ A: 5 }));
    await expect(service.reserve("A", 0)).rejects.toBeInstanceOf(RangeError);
  });
});

describe("reserveMany", () => {
  it("reserves every item", async () => {
    const store = new InMemoryStockStore({ A: 2, B: 2 });
    const service = new InventoryService(store);
    await service.reserveMany([
      { sku: "A", qty: 1 },
      { sku: "B", qty: 2 },
    ]);
    expect(await store.getStock("A")).toBe(1);
    expect(await store.getStock("B")).toBe(0);
  });

  it("reserves nothing if any item is short", async () => {
    const store = new InMemoryStockStore({ A: 5, B: 0 });
    const service = new InventoryService(store);
    await expect(
      service.reserveMany([
        { sku: "A", qty: 1 },
        { sku: "B", qty: 1 },
      ]),
    ).rejects.toBeInstanceOf(InsufficientStockError);
    expect(await store.getStock("A")).toBe(5);
  });
});
