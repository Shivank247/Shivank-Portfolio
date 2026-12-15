# API contract

Public: `GET /api/health`, `GET /api/profile`, `GET /api/projects`, and `GET /api/projects/:slug`. Project responses contain `slug,title,summary,description,role,stack,githubUrl,liveUrl,featured`; collection results are arrays and exclude drafts.

Contact: `POST /api/contact` accepts `{name,email,subject,message}` and returns `201 {id}` only after persistence.

Admin: `POST /api/admin/login`, `GET /api/admin/session`, `POST /api/admin/logout`, `GET/POST /api/admin/projects`, `PATCH/DELETE /api/admin/projects/:slug`, `GET /api/admin/messages`, and `PATCH /api/admin/messages/:id` are implemented. Protected mutations require the HTTP-only session cookie, trusted `Origin`, and `X-CSRF-Token` returned by the session route.

Errors are `{error:string}` using 400 validation, 401 unauthenticated/invalid credentials, 403 origin/CSRF failure, 404 missing resource, 409 duplicate slug, 413 body too large, 429 rate limit, 500 unexpected error, and 503 unavailable health dependency.
