# Portfolio API

Copy `.env.example` to `.env` and set every required variable. Start with `npm run dev -w backend`. Generate the owner hash with `npm run hash-password -w backend -- "a-long-unique-password"`.

The API requires PostgreSQL for all project, session and message routes. It uses secure HTTP-only cookie sessions and CSRF headers; do not put secrets in frontend variables. See `../docs/BACKEND_IMPLEMENTATION.md` and `../docs/API_CONTRACT.md`.
