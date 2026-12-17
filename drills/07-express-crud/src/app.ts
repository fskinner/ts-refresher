import express, { type Express } from "express";
import { ProductStore } from "./store";
import { validateProduct } from "./validate";

export function createApp(store: ProductStore = new ProductStore()): Express {
  const app = express();
  app.use(express.json());

  app.get("/products", (_req, res) => {
    res.json(store.list());
  });

  app.get("/products/:id", (req, res) => {
    const product = store.get(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  });

  app.post("/products", (req, res) => {
    const result = validateProduct(req.body);
    if (!result.ok) return res.status(400).json({ error: result.error });
    res.status(201).json(store.create(result.value));
  });

  return app;
}
