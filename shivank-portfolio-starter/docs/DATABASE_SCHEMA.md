# Database schema

`projects` stores public and draft portfolio projects. Public queries select only rows where `published=true`; `sort_order` is constrained to 0–10000. Seed inserts use `ON CONFLICT DO NOTHING`, so owner edits are never overwritten.

`contact_messages` is private. Its bigint identifier is serialized as a string in API responses to avoid JavaScript precision loss.

`admin_sessions` (migration `002_sessions_indexes.sql`) stores only a SHA-256 HMAC of an opaque random cookie token, a separate CSRF token, expiry time and revocation time. The plaintext session cookie is never stored in PostgreSQL.

Run migrations only against a dedicated database: `npm run db:migrate`, then seed with `npm run db:seed`.
