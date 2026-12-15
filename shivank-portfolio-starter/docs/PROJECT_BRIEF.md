# Shivank Singh — Personal Portfolio
## Assignment (mandatory)
React frontend, Node/Express backend, PostgreSQL storing project details, live deployment (Vercel frontend; Vercel-compatible API or separate Node hosting, Neon database). Tutorial reference: https://youtu.be/0YFrGy_mzjY?si=fMx0fzQo7etI4GVy — inspiration only; do not clone its appearance.
## Proposed design
Developer's Field Notes: distinctive editorial engineering portfolio, dark graphite with icy blue accents, warm light mode, asymmetric typographic hero, project case-study grid, subtle blueprint motifs, restrained motion. Avoid generic skill progress bars, excessive gradients, stock portraits and fake 3D. Mobile first, keyboard accessible, reduced-motion support. Use CSS tokens; no paid assets.
## Public functionality
Home, About, Projects with search/filter, dedicated case studies (problem, role, architecture, tradeoffs, outcome only when supported), Skills, Education, achievements, verified social links, contact form, optional resume download once approved asset exists. Genuine loading/error/empty states. No invented achievements or fake GitHub stats.
## Admin functionality (planned)
Single-owner authentication with hashed password and secure session or a carefully documented JWT scheme; no public registration. Project CRUD, publish/unpublish, featured and order controls, contact inbox. Server-side authorization on every write. Protect against CSRF as appropriate, validate all input, rate-limit login/contact, escape output; never expose secrets or inbox publicly.
## Content rules
Use seeds as source of truth. Resume supplied by user is not included (contains personal contact info). Phone/email excluded by default. Only use approved public assets, hide absent links. Verify existing URLs, no claims of production usage or fabricated metrics. MIRROR//AI and ARTISAN AI are team projects. Add internships/certificates only with confirmed information and permission; offer does not prove completion.
## Quality gates
Run builds and tests; verify DB persistence, admin authorization, input validation, API error states, contact writes, responsive screens at 360/768/1440px, keyboard navigation, no broken links and deployment. Target high quality, not an unverified 10/10 score.
