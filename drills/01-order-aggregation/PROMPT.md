# Drill 01: Order aggregation

You've joined a small e-commerce team. The finance team already uses `totalsByCustomer` for a dashboard and now wants two more reports.

## Starter code

`src/orders.ts` has the `Order` type, `orderTotalCents`, and `totalsByCustomer`. Only orders with status `paid` count as revenue; `refunded` and `cancelled` never do.

## Task

Add to `src/orders.ts`:

1. `topCustomers(orders, n)` returns the `n` customers with the highest paid revenue as `{ customerId, totalCents }[]`, highest first. Break ties by `customerId` ascending. If `n` exceeds the number of customers, return all of them.
2. `revenueByMonth(orders)` returns a `Map<string, number>` of paid revenue per month, keyed `"YYYY-MM"` using **UTC**. Keys must iterate in chronological order, whatever order the orders arrive in. Months with no revenue are omitted.

Don't mutate the input array. Existing tests must keep passing.

## Check your work

`npm test -- 01-`
