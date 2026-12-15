# Deployment plan (not deployed)

Use the nested `shivank-portfolio-starter/` directory as the build root. Frontend: Vercel root `frontend`, build `npm run build`, output `dist`; retain the existing SPA fallback but proxy `/api` before it to the backend for same-origin cookies. Backend: a Node host such as Render, root repository application directory, start `npm run start -w backend`.

Set `DATABASE_URL`, `FRONTEND_URL` (the exact frontend origin), `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, `SESSION_SECRET`, `SESSION_TTL_HOURS`, and `NODE_ENV=production` on the backend only. Use a dedicated Neon PostgreSQL database, run `npm run db:migrate` then `npm run db:seed` from an authorized environment. Never set secrets with `VITE_` prefixes. Smoke-test `/api/health`, public reads, login, CSRF rejection and cookie behavior after deployment.
