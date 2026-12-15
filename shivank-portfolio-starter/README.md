# Shivank Singh | Personal Portfolio
A full-stack portfolio implementation: React/Vite frontend, Express 5 API, PostgreSQL projects/contact inbox and secure owner-only administration. Public profile content remains from approved seed data.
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
## Source content and privacy
Profile and three projects from the user's November 2026 resume; MIRROR//AI and links from prior project discussions. Verify links and current education before publication. No private phone, email, resume PDF, profile photo or credentials included. Add approved public assets later. Keep repository private until content and security reviewed.
