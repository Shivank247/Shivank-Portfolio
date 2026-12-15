# Deployment architecture

The reported production frontend is [Vercel](https://shivank-portfolio-ivory.vercel.app), the backend is [Render](https://shivank-portfolio-ve4n.onrender.com), and the database is Neon PostgreSQL. The checked-in Vercel config proxies `/api` to Render before the SPA fallback; a read-only health request through the proxy returned HTTP 200 during the release review.

Use the nested `shivank-portfolio-starter/` directory as the application root. Frontend: Vercel root `frontend`, build `npm run build`, output `dist`; retain the existing SPA fallback and `/api` proxy for same-origin cookies. Backend: Render root repository application directory, start `npm run start -w backend`.

Set `DATABASE_URL`, `FRONTEND_URL` (the exact frontend origin), `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, `SESSION_SECRET`, `SESSION_TTL_HOURS`, and `NODE_ENV=production` on the backend only. Use a dedicated Neon PostgreSQL database, run `npm run db:migrate` then `npm run db:seed` from an authorized environment. Never set secrets with `VITE_` prefixes. Smoke-test `/api/health`, public reads, login, CSRF rejection and cookie behavior after deployment.
