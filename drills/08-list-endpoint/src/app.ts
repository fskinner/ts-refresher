import express, { type Express } from "express";
import { listUsers } from "./listUsers";
import type { User } from "./users";

export function createApp(users: User[] = []): Express {
  const app = express();

  app.get("/users", (req, res) => {
    res.json(listUsers(users, req.query as Record<string, string>));
  });

  return app;
}
