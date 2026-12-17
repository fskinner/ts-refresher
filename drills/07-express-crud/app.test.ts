import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "./src/app";

async function seed(app: ReturnType<typeof createApp>) {
  const res = await request(app).post("/products").send({ name: "Mug", priceCents: 1200 });
  return res.body as { id: string; name: string; priceCents: number };
}

describe("existing routes", () => {
  it("creates and fetches a product", async () => {
    const app = createApp();
    const created = await seed(app);
    expect(created).toEqual({ id: "1", name: "Mug", priceCents: 1200 });
    const res = await request(app).get("/products/1");
    expect(res.status).toBe(200);
    expect(res.body).toEqual(created);
  });

  it("rejects an invalid product", async () => {
    const res = await request(createApp()).post("/products").send({ name: "", priceCents: 1 });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });
});

describe("PUT /products/:id", () => {
  it("replaces a product", async () => {
    const app = createApp();
    await seed(app);
    const res = await request(app).put("/products/1").send({ name: "Big Mug", priceCents: 1500 });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ id: "1", name: "Big Mug", priceCents: 1500 });
  });

  it("404s for an unknown product", async () => {
    const res = await request(createApp()).put("/products/99").send({ name: "x", priceCents: 1 });
    expect(res.status).toBe(404);
  });
});

describe("DELETE /products/:id", () => {
  it("removes a product", async () => {
    const app = createApp();
    await seed(app);
    const res = await request(app).delete("/products/1");
    expect(res.status).toBe(204);
    expect((await request(app).get("/products/1")).status).toBe(404);
  });
});

describe("malformed JSON", () => {
  it("returns a JSON 400", async () => {
    const res = await request(createApp())
      .post("/products")
      .set("Content-Type", "application/json")
      .send("{not json");
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: "Invalid JSON" });
  });
});
