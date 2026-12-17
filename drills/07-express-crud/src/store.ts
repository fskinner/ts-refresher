import type { ProductInput } from "./validate";

export interface Product extends ProductInput {
  id: string;
}

export class ProductStore {
  private readonly products = new Map<string, Product>();
  private nextId = 1;

  list(): Product[] {
    return [...this.products.values()];
  }

  get(id: string): Product | undefined {
    return this.products.get(id);
  }

  create(input: ProductInput): Product {
    const product: Product = { id: String(this.nextId++), ...input };
    this.products.set(product.id, product);
    return product;
  }
}
