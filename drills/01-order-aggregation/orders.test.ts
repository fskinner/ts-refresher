import { describe, expect, it } from "vitest";
import {
  orderTotalCents,
  revenueByMonth,
  topCustomers,
  totalsByCustomer,
  type Order,
} from "./src/orders";

function order(
  id: string,
  customerId: string,
  placedAt: string,
  cents: number,
  status: Order["status"] = "paid",
): Order {
  return {
    id,
    customerId,
    placedAt,
    status,
    items: [{ sku: "A", unitPriceCents: cents, quantity: 1 }],
  };
}

const orders: Order[] = [
  order("1", "alice", "2024-01-15T10:00:00Z", 1000),
  order("2", "bob", "2024-01-20T10:00:00Z", 500),
  order("3", "alice", "2024-02-02T10:00:00Z", 700),
  order("4", "carol", "2024-02-03T10:00:00Z", 900, "refunded"),
  order("5", "bob", "2024-03-01T10:00:00Z", 300, "cancelled"),
];

describe("existing behaviour", () => {
  it("sums line items", () => {
    expect(
      orderTotalCents({
        ...orders[0]!,
        items: [
          { sku: "A", unitPriceCents: 250, quantity: 2 },
          { sku: "B", unitPriceCents: 100, quantity: 3 },
        ],
      }),
    ).toBe(800);
  });

  it("totals paid orders per customer", () => {
    expect(Object.fromEntries(totalsByCustomer(orders))).toEqual({
      alice: 1700,
      bob: 500,
    });
  });
});

describe("topCustomers", () => {
  it("returns the top n by paid revenue", () => {
    expect(topCustomers(orders, 1)).toEqual([
      { customerId: "alice", totalCents: 1700 },
    ]);
  });

  it("returns everyone when n is larger than the customer count", () => {
    expect(topCustomers(orders, 10)).toEqual([
      { customerId: "alice", totalCents: 1700 },
      { customerId: "bob", totalCents: 500 },
    ]);
  });
});

describe("revenueByMonth", () => {
  it("groups paid revenue by UTC month", () => {
    expect(Object.fromEntries(revenueByMonth(orders))).toEqual({
      "2024-01": 1500,
      "2024-02": 700,
    });
  });
});
