import type { User } from "./users";

export type Query = Record<string, string | string[] | undefined>;

export function listUsers(users: User[], _query: Query) {
  return { data: users };
}
