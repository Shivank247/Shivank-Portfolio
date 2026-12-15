# Shivank Singh | Personal Portfolio
A full-stack portfolio implementation: React/Vite frontend, Express 5 API, PostgreSQL projects/contact inbox and secure owner-only administration. Public profile content remains from approved seed data.

Release v1.0.0 · [Live portfolio](https://shivank-portfolio-ivory.vercel.app) · [Backend health](https://shivank-portfolio-ve4n.onrender.com/api/health) · [Project overview](../README.md)

Signature Hybrid combines Field Notes editorial design, SIGNAL engineering aesthetics and ATELIER light mode. Its frontend includes a rotatable 3D hero, bento project showcase, case studies, a skills constellation, floating navigation, command palette, recruiter mode, and persistent dark/light themes. The frontend is hosted on Vercel, the Express API on Render, and PostgreSQL on Neon; Vercel proxies `/api` before the SPA fallback. See [deployment](docs/DEPLOYMENT.md), [schema](docs/DATABASE_SCHEMA.md), and [API contract](docs/API_CONTRACT.md).
## Quick start (PowerShell)
Requires Node.js 22+, npm, Git and a dedicated PostgreSQL database.
```powershell
npm install
Copy-Item backend/.env.example backend/.env
# Edit backend/.env: DATABASE_URL, ADMIN_EMAIL, ADMIN_PASSWORD_HASH and SESSION_SECRET
npm run db:migrate
npm run db:seed
npm run dev
```
Frontend http://localhost:5173; API http://localhost:5000/api/health. Run `npm test` and `npm run build` from the root. Generate an owner password hash with `npm run hash-password -w backend -- "a-long-unique-password"`. See `docs/BACKEND_IMPLEMENTATION.md`, `docs/API_CONTRACT.md` and `AGENTS.md`.

The existing hash command accepts a password on the command line, which may expose it in shell history or process listings. Run it only in a trusted environment and handle the resulting hash as a secret. `SESSION_SECRET` must be at least 32 characters. Use `NODE_ENV=production` and HTTPS for deployment; keep `DATABASE_URL` and all secrets out of `VITE_` variables.

## Verification

The owner reports 22 manual production checks passed. On 2026-12-15, backend unit tests passed 4/4, frontend unit tests passed 4/4, the production build passed, and full `npm audit` reported zero vulnerabilities. Automated PostgreSQL integration and browser end-to-end coverage remain unverified; see [backend verification](docs/BACKEND_VERIFICATION.md) and [frontend verification](docs/FRONTEND_VERIFICATION.md).
## Source content and privacy
Profile and three projects from the user's November 2026 resume; MIRROR//AI and links from prior project discussions. Verify links and current education before publication. No private phone, email, resume PDF, profile photo or credentials included. Add approved public assets later. Keep repository private until content and security reviewed.
