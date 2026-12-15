# Acceptance checklist
- [ ] Install and build with a committed lockfile.
- [ ] Migrate and seed dedicated PostgreSQL database; repeated seed preserves edits.
- [x] Unit validation for project URL/slug, contact fields and secure configuration.
- [ ] With a disposable PostgreSQL database: API profile and published project read; draft projects never public.
- [ ] With a disposable PostgreSQL database: project detail, login/logout, expiry, CSRF/origin rejection, CRUD and inbox persistence.
- [ ] Contact validation, rate limit and private inbox integration.
- [ ] Responsive keyboard-accessible UI; reduced motion; no layout overflow.
- [ ] Verified real assets and links, no personal data accidentally published.
- [ ] CI build and tests green, deployed UI/API/DB smoke-tested.
