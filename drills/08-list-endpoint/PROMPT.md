# Drill 08: List endpoint

The admin UI needs a usable users table. `GET /users` currently dumps everything.

## Starter code

- `src/users.ts` has the `User` type.
- `src/listUsers.ts` has `listUsers(users, query)`, a pure function that currently returns `{ data: users }`.
- `src/app.ts` has `createApp(users?)` wiring `GET /users` to it.

A `User` is `{ id: number, name, email, role: "admin" | "member", createdAt: ISO string, active: boolean }`.

## Task

Support these query params on `GET /users`:

| Param | Rules |
|---|---|
| `page` | integer `>= 1`, default `1` |
| `pageSize` | integer `1..50`, default `10` |
| `role` | `admin` or `member` |
| `active` | `true` or `false` |
| `q` | case-insensitive substring match on `name` or `email` |
| `sort` | `id` (default), `name` or `createdAt`; a `-` prefix means descending, e.g. `-createdAt`. Ties are broken by `id` ascending. |

Filters apply first, then sort, then pagination. The response shape becomes:

```json
{ "data": [...], "page": 1, "pageSize": 10, "total": 37, "totalPages": 4 }
```

`total` is the count **after filtering**, and `totalPages` is `0` when `total` is `0`. A page past the end returns empty `data`, not an error. Any invalid param returns `400` with `{ "error": "..." }`.

Keep the logic in `listUsers` and the handler thin. Existing tests must keep passing.

## Check your work

`npm test -- 08-`
