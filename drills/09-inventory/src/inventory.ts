export class InsufficientStockError extends Error {
  constructor(readonly sku: string) {
    super(`Insufficient stock for ${sku}`);
    this.name = "InsufficientStockError";
  }
}

export interface StockStore {
  getStock(sku: string): Promise<number>;
  setStock(sku: string, quantity: number): Promise<void>;
}

const nextMacrotask = () => new Promise<void>((resolve) => setImmediate(resolve));

/** Simulates a database with latency on every call. */
export class InMemoryStockStore implements StockStore {
  private readonly stock: Map<string, number>;
  private inFlight = 0;
  /** Highest number of store calls in flight at the same time. */
  maxInFlight = 0;

  constructor(initial: Record<string, number>) {
    this.stock = new Map(Object.entries(initial));
  }

  async getStock(sku: string): Promise<number> {
    return this.track(() => this.stock.get(sku) ?? 0);
  }

  async setStock(sku: string, quantity: number): Promise<void> {
    await this.track(() => {
      this.stock.set(sku, quantity);
    });
  }

  private async track<T>(operation: () => T): Promise<T> {
    this.inFlight++;
    this.maxInFlight = Math.max(this.maxInFlight, this.inFlight);
    await nextMacrotask();
    try {
      return operation();
    } finally {
      this.inFlight--;
    }
  }
}

export class InventoryService {
  constructor(private readonly store: StockStore) {}

  async reserve(sku: string, qty: number): Promise<void> {
    const stock = await this.store.getStock(sku);
    if (stock < qty) throw new InsufficientStockError(sku);
    await this.store.setStock(sku, stock - qty);
  }
}
