# Website Update Progress

Continuation instruction: read this file, verify the checkboxes against the actual
project state, and resume from the first unfinished task. Run `npm run build` at the
end of any session that changes code.

## Status legend

- [ ] = pending
- [x] = done and verified

## Task list

### 1. Audit (complete)

- [x] Read all routes: `/`, `/about`, `/services`, `/services/[slug]`, `/clients`, `/contact`, `/privacy`, `/terms`, `not-found`
- [x] Read components: `site.tsx`, `home-sections.tsx`, `contact-form.tsx`, `header.tsx`
- [x] Read config: `package.json`, `next.config.mjs`, `pnpm-workspace.yaml`, `globals.css`

### 2. Bugs found during audit

- [x] `/services` listing page was overwritten with a duplicate of the service detail page (route dead end) — restore it
- [x] `src/components/header.tsx` is an unused duplicate Header component — delete
- [x] Duplicate `id="top"` on `<body>` and the header — remove from body
- [x] Home page metadata sets a wrong `metadataBase` (`mvccontrols.com`) that overrides the root layout — remove
- [x] Clients page OG image typo `engr1.jpgg` — fix
- [x] Duplicate hero/intro/capability CSS block (lines ~807-1171) with degraded font sizes — remove
- [x] Old `.capability-grid` mobile rules force 2 columns on mobile, overriding the newer single-column card block — remove/fix
- [x] Value cards, client name grid, partner cards stay 2-column on mobile — force single column (col-12)
- [x] No global horizontal-overflow protection — add `overflow-x: clip` guard
- [x] Paragraph typography very small on desktop (11-13px) — scale up with responsive sizes
- [x] Contact form success message typo ("succssfully") — fix
- [x] `pnpm-workspace.yaml` missing `packages` field (breaks `pnpm install`) — fix
- [x] Empty leftover `src/app/index.html` — delete

### 3. Fixes applied

- [x] Task 2: created this progress file
- [x] Task 3: globals.css — removed duplicate block, added overflow guard, improved typography
- [x] Task 4: restored `/services` page; single-column mobile cards on all routes
- [x] Task 5: components cleaned up (dead duplicate header removed, form typo fixed, clients page cleaned)
- [x] Task 6: metadata fixed (layout `id`, home `metadataBase`, clients OG image)
- [x] Task 7: `npm run typecheck` passed with no errors
- [x] Task 7: `npm run build` completed successfully (all 11 routes prerendered)

### 4. Remaining known issues

None outstanding. Note for future sessions: `NEXT_PUBLIC_SITE_URL` and the social URL
environment variables are optional; sensible defaults are used when they are absent.
