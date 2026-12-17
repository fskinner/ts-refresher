import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "./src/app";
import type { User } from "./src/users";

function makeUsers(count: number): User[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `User ${String(i + 1).padStart(2, "0")}`,
    email: `user${i + 1}@example.com`,
    role: i % 5 === 0 ? "admin" : "member",
    createdAt: new Date(Date.UTC(2024, 0, 1 + i)).toISOString(),
    active: i % 2 === 0,
  }));
}

const users = makeUsers(25);
const app = createApp(users);

describe("GET /users", () => {
  it("paginates with sensible defaults", async () => {
    const res = await request(app).get("/users");
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(10);
    expect(res.body).toMatchObject({ page: 1, pageSize: 10, total: 25, totalPages: 3 });
  });

  it("returns the requested page", async () => {
    const res = await request(app).get("/users?page=3&pageSize=10");
    expect(res.body.data.map((u: User) => u.id)).toEqual([21, 22, 23, 24, 25]);
  });

  it("filters by role and reports the filtered total", async () => {
    const res = await request(app).get("/users?role=admin");
    expect(res.body.total).toBe(5);
    expect(res.body.data.every((u: User) => u.role === "admin")).toBe(true);
  });

  it("searches name and email case-insensitively", async () => {
    const res = await request(app).get("/users?q=USER 07");
    expect(res.body.data.map((u: User) => u.id)).toEqual([7]);
  });

  it("sorts descending with a - prefix", async () => {
    const res = await request(app).get("/users?sort=-createdAt&pageSize=3");
    expect(res.body.data.map((u: User) => u.id)).toEqual([25, 24, 23]);
  });

  it("rejects an invalid param", async () => {
    const res = await request(app).get("/users?pageSize=500");
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });
});
