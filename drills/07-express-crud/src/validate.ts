export interface ProductInput {
  name: string;
  priceCents: number;
}

export type ValidationResult =
  | { ok: true; value: ProductInput }
  | { ok: false; error: string };

export function validateProduct(body: unknown): ValidationResult {
  if (typeof body !== "object" || body === null) {
    return { ok: false, error: "Body must be an object" };
  }
  const { name, priceCents } = body as Record<string, unknown>;
  if (typeof name !== "string" || name.trim() === "") {
    return { ok: false, error: "name must be a non-blank string" };
  }
  if (!Number.isInteger(priceCents) || (priceCents as number) < 0) {
    return { ok: false, error: "priceCents must be a non-negative integer" };
  }
  return { ok: true, value: { name: name.trim(), priceCents: priceCents as number } };
}
