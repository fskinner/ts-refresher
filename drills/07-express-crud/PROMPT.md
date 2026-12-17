# Drill 07: Express CRUD

The catalog service exposes products. Read and create already work, and the mobile team now needs to edit and remove products.

## Starter code

- `src/validate.ts` has the pure `validateProduct(body)`.
- `src/store.ts` has an in-memory `ProductStore`.
- `src/app.ts` has `createApp(store?)` with `GET /products`, `GET /products/:id` and `POST /products`.

A product is `{ id, name, priceCents }`. `name` is a non-blank string and `priceCents` is a non-negative integer. Errors are JSON, `{ "error": "..." }`.

## Task

1. `PUT /products/:id` replaces a product wholesale. It returns `200` with the product and ignores any `id` in the body. If the product doesn't exist, return `404`. That check comes **before** body validation. Invalid bodies return `400`.
2. `DELETE /products/:id` returns `204` with no body, or `404` if the product doesn't exist.
3. A malformed JSON body on any route should return `400` with `{ "error": "Invalid JSON" }` instead of Express's default HTML error.

Keep the validation logic in the pure function and the handlers thin. Existing tests must keep passing.

## Check your work

`npm test -- 07-`
