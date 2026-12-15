# Locked frontend design — Signature Hybrid
Owner: Shivank Singh. Do not substitute an unrelated design or use the similarly named Shivani profile.

## Nine locked decisions
1. Overall: Signature Hybrid — Field Notes editorial identity + SIGNAL technical case studies + ATELIER light mode.
2. Hero: interactive 3D engineering visualization. This implementation projects a rotating 3D sphere onto Canvas; drag and arrow keys, pause and reset, no external API.
3. Projects: asymmetric bento grid and dedicated case study pages, using actual PostgreSQL-backed project data.
4. Themes: dark and light, persistent setting, including the admin dashboard.
5. Motion: restrained cinematic entrance and hover transitions, reduced-motion support; no heavy animation framework needed.
6. Navigation: floating responsive header with Ctrl/Cmd+K searchable command palette.
7. Typography: self-hosted Instrument Serif and Inter via Fontsource.
8. Skills: interactive constellation and categorized skill list; selecting a technology reveals matching published projects.
9. Admin: owner-only control centre in both themes, project editor and contact inbox, awaiting protected API implementation.

Tokens: graphite #111318, charcoal #191d24, ice blue #b5caff, pearl #f2f1ef, ivory #f6f3ed, light ink #20232a, light accent #315891. Use spacious asymmetric editorial typography, blueprints and conceptual project illustrations. Do not claim these are real screenshots. Use only owner-approved assets; no fake stats, credentials, contact details, project results, testimonials or internships.

## Scope and current limitations
Frontend source supplied in this bundle is intended to replace the original frontend starter. Public API reads are compatible with the current starter. Contact and admin UI use planned API routes and cannot be considered functional until the backend implements them. Resume link is intentionally absent until VITE_RESUME_URL is supplied with an approved redacted asset. Certificates and internship completion claims remain out of scope until verified. The profile API is static JSON in the starter; project CRUD and publishing are the required database-backed flows. Profile/certificate editing can be future scope, not pretend functionality. Case-study claims are limited to current database fields. Verify seed URLs before public deployment.
