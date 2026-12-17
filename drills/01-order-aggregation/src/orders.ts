export type OrderStatus = "paid" | "refunded" | "cancelled";

export interface OrderItem {
  sku: string;
  unitPriceCents: number;
  quantity: number;
}

export interface Order {
  id: string;
  customerId: string;
  /** ISO 8601 timestamp */
  placedAt: string;
  status: OrderStatus;
  items: OrderItem[];
}

export function orderTotalCents(order: Order): number {
  return order.items.reduce(
    (sum, item) => sum + item.unitPriceCents * item.quantity,
    0,
  );
}

/** Paid revenue per customer. Customers with no paid orders are absent. */
export function totalsByCustomer(orders: Order[]): Map<string, number> {
  const totals = new Map<string, number>();
  for (const order of orders) {
    if (order.status !== "paid") continue;
    totals.set(
      order.customerId,
      (totals.get(order.customerId) ?? 0) + orderTotalCents(order),
    );
  }
  return totals;
}
