# PostgreSQL

Use a dedicated portfolio database (local or Neon). Copy `backend/.env.example` to `backend/.env`, set `DATABASE_URL`, then run `npm run db:migrate` and `npm run db:seed`. Seeds contain approved project content and use `ON CONFLICT DO NOTHING`, preserving administrator edits. Migrations are transactional and tracked in `schema_migrations`; never edit an applied migration—add a numbered file instead. See `docs/DATABASE_SCHEMA.md`.
