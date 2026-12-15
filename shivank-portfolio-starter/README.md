# Shivank Singh | Personal Portfolio
A full-stack portfolio starter repository. It contains a minimal React page, Express read endpoints, PostgreSQL migration/seed scripts, real content and a Codex build specification. It is not a finished portfolio.
## Quick start (PowerShell)
Requires Node.js 22+, npm, Git and a dedicated PostgreSQL database.
```powershell
npm install
Copy-Item backend/.env.example backend/.env
# Edit backend/.env and set DATABASE_URL
npm run db:migrate
npm run db:seed
npm run dev
```
Frontend http://localhost:5173; API http://localhost:5000/api/health. Run `npm test` and `npm run build` from the root. The starter has only a seed integrity test; Codex must add substantive tests. The first npm install creates the lockfile; commit it after review. Frontend/admin/contact design and full deployment are planned, not completed. See `docs/CODEX_PROMPT.md` and `AGENTS.md`.
## Source content and privacy
Profile and three projects from the user's November 2026 resume; MIRROR//AI and links from prior project discussions. Verify links and current education before publication. No private phone, email, resume PDF, profile photo or credentials included. Add approved public assets later. Keep repository private until content and security reviewed.
