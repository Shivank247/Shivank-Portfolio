# Backend implementation

The Express 5 API is created by `createApp({ db, settings })`; importing it does not open a listening port. `server.js` validates the environment, opens the PostgreSQL pool and closes it on SIGINT/SIGTERM.

Security: Helmet, exact-origin credentialed CORS, origin checks for browser mutations, JSON body limits, general/login/contact rate limits, Zod 4.6.7 validation, parameterized queries, HTTP-only `SameSite=Lax` session cookies, hashed opaque session storage and per-session CSRF tokens.

Generate the owner password hash:

```powershell
npm run hash-password -w backend -- "use-a-long-unique-password"
```

Copy the result into `ADMIN_PASSWORD_HASH`; do not commit it.
