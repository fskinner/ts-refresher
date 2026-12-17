# Drill 09: Inventory reservation

Checkout reserves stock before charging the card. During a flash sale the shop oversold an item: two customers both bought the last unit.

## Starter code

`src/inventory.ts` has:

- `StockStore`, an async interface with `getStock` and `setStock`.
- `InMemoryStockStore`, a simulated slow store. It tracks `maxInFlight`, the highest number of calls in flight at once.
- `InventoryService.reserve(sku, qty)`, which reads the stock, throws `InsufficientStockError` if there isn't enough, and otherwise writes back the lower stock.

It works when called one at a time and breaks when called concurrently.

## Task

1. **Fix the race.** Concurrent `reserve` calls for the same SKU must never oversell. Different SKUs must **not** block each other. A failed reservation (`InsufficientStockError` or a store error) must not wedge later calls for that SKU.
2. **Validate quantity.** `qty` must be a positive integer, otherwise `reserve` rejects with a `RangeError`.
3. **Add `reserveMany(items: { sku: string; qty: number }[])`.** It is all-or-nothing: if any SKU lacks stock, none are reserved and it rejects with `InsufficientStockError`. Duplicate SKUs in the list add up. Two concurrent `reserveMany` calls with the same SKUs in different orders must not deadlock.

Existing tests must keep passing.

## Check your work

`npm test -- 09-`
