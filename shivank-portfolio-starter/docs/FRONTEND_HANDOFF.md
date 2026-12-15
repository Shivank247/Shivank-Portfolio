# Frontend handoff and integration contract

Repository: `Shivank247/Shivank-Portfolio`, existing app nested under `shivank-portfolio-starter/`. Keep that root. This archive contains only a replacement `frontend/` and these new docs. Preserve backend, database, existing AGENTS.md and existing docs. Preserve any real owner-approved assets already present; remove obsolete README-only component placeholders if desired. Do not copy the outer archive folder into a second nested starter directory. No dependencies or secrets included.

## Run
From `shivank-portfolio-starter/`, Node 22+, run `npm install` to install workspaces and create a lockfile; then `npm run test -w frontend`, `npm run build -w frontend`. For live data, configure backend/.env per existing database docs, run `npm run db:migrate`, `npm run db:seed`, then `npm run dev`. Frontend port 5173; API port 5000. Existing Vite proxy handles `/api`. `VITE_API_URL` is the API origin only (no /api suffix). For admin production, prefer same-origin proxy (Vercel `/api/:path*` to the real backend origin before SPA fallback). Do not use a guessed backend URL. The included vercel.json provides an SPA fallback; verify routing with actual host and adjust as needed. Same-origin cookie sessions avoid third-party-cookie limitations. If cross-origin development is used, allow only configured origins, credentials, secure cookies as applicable, and CSRF protections. Never put credentials in VITE variables. Do not claim admin works until it is tested with real session cookies and auth.

## API compatibility
Existing endpoints (unchanged):
- GET /api/profile -> profile object from database/seeds/profile.json.
- GET /api/projects -> array of published projects, with slug, title, summary, description, role, stack[], githubUrl, liveUrl, featured.
- GET /api/health -> existing status.

Frontend expectations for planned endpoints (agree with backend implementation; not yet present in starter):
- POST /api/contact body `{name,email,subject,message}` -> 201 JSON or 204. Validate server-side, rate limit, persist in database. Never claim success unless server confirms.
- GET /api/admin/session -> `{authenticated:false}` or 401, or `{authenticated:true,csrfToken:"..."}`. Use a server-managed secure HttpOnly session. 404/501 handled as unavailable, not fake login.
- POST /api/admin/login body `{email,password}` -> 200 JSON or 204, set session cookie. UI then reads session.
- POST /api/admin/logout -> 200 JSON or 204; invalidate session. Include X-CSRF-Token when issued.
- GET /api/admin/projects -> array with public fields plus `published`, `sortOrder`; include drafts only here. POST /api/admin/projects and PATCH /api/admin/projects/:slug accept `{slug,title,summary,description,role,stack,githubUrl,liveUrl,featured,published,sortOrder}`. Keep slug immutable on PATCH. DELETE same path -> 204 or JSON. Refresh public projects after successful writes.
- GET /api/admin/messages -> array `{id,name,email,subject,message,isRead,createdAt}`; PATCH /api/admin/messages/:id body `{isRead:boolean}`. Private only.
- All protected mutations: X-CSRF-Token from session response; server validates token and trusted origin. Login also needs origin/rate limiting. Standard `{error:string}` errors. HTTP 401 for missing session, 403 unauthorized. No public admin registration. Every backend admin route must enforce auth regardless of frontend visibility. Validate URLs, input size, query parameters, and DB operations. Use parameterized queries. Do not store authentication tokens in localStorage.

Dedicated case studies intentionally use the existing published collection API, so they work without a new endpoint. Backend can add GET /api/projects/:slug without breaking this behavior.

## Acceptance gates
1. Install deps and commit workspace lockfile. Run frontend unit tests, existing backend tests, production build; add browser integration tests for routes, theme, search, filtering, keyboard navigation, admin and contact.
2. With real DB and API, verify actual published project data and no draft leakage. Exercise CRUD with a temporary test project in a disposable test DB. Verify reload persistence, unauthorized writes, CSRF failure, login/logout, validation, message privacy, and 404/500 handling. Do not modify production data for tests.
3. Browser test widths 360, 768, 1440 px in both themes. Check no horizontal overflow, legible typography, contrast, keyboard focus, dialog Escape, canvas keyboard controls and reduced-motion. Validate actual screenshots and links. Run Lighthouse when browser available; report actual results, not promised 10/10.
4. Deployment: verify deep links /projects/... and /recruiter load after direct refresh; /api paths return JSON not SPA HTML. Only enable resume with owner-approved asset. Keep actual secrets in local and host environment settings.

## Validation status of supplied source
Three dependency-free content unit tests passed locally. JSX source parsed with TypeScript transpile diagnostics (syntax only); CSS parsed for top-level errors. npm registry DNS/network was unavailable here, so React/Vite installation, bundling, browser rendering and live backend integration are not verified. Codex must perform those checks and fix errors before merge. No GitHub changes were made by this delivery.
