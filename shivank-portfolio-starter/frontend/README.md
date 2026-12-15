# Signature Hybrid — frontend

React/Vite SPA, Instrument Serif + Inter, native Canvas 3D projection, CSS tokens and transitions, React Router and Lucide icons. No paid API or external image service. See `../docs/FRONTEND_LOCK.md` and `../docs/FRONTEND_HANDOFF.md` for the locked design, environment setup and API contracts.

From the workspace root: `npm install`, `npm run test -w frontend`, `npm run build -w frontend`; use `npm run dev` for the frontend and backend together. The live project list requires PostgreSQL and seeded records. Admin and contact UI await planned backend endpoints. No public resume asset is included. Do not expose credentials.

The UI deliberately has no runtime fallback records: profile and published projects are fetched from `/api/profile` and `/api/projects`. The contact form and owner control centre only report success after their planned backend endpoints respond successfully; a missing endpoint is shown as unavailable. Authentication relies on HTTP-only cookies and an optional server-issued CSRF header—never browser storage.

See `../docs/FRONTEND_VERIFICATION.md` for the latest local verification outcome and backend dependencies.
