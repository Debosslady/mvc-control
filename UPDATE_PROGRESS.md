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
- [x] Read components: `site.tsx`, `home-sections.tsx`, `contact-form.tsx`
- [x] Read config: `package.json`, `next.config.mjs`, `pnpm-workspace.yaml`, `globals.css`

### 2. Bugs found during audit

- [x] `/services` listing page was overwritten with a duplicate of the service detail page (route dead end) — RESTORED (verified in build output)
- [x] `src/components/header.tsx` unused duplicate Header component — DELETED (verified: no references remain)
- [x] Duplicate `id="top"` on `<body>` and the header — REMOVED from body (verified in layout.tsx)
- [x] Home page metadata set a wrong `metadataBase` (`mvccontrols.com`) — REMOVED (verified in page.tsx)
- [x] Clients page OG image typo `engr1.jpgg` — FIXED
- [x] Duplicate hero/intro/capability CSS block (~420 lines) with degraded font sizes — REMOVED
- [x] Old `.capability-grid` mobile rules forced 2 columns on phones — REMOVED
- [x] Value cards, client name grid, partner cards stayed 2-3 column on mobile — now single column (verified in media queries)
- [x] No global horizontal-overflow protection — ADDED `overflow-x: clip` on html/body
- [x] Paragraph typography very small on desktop (11-13px) — scaled with fluid clamp() sizes
- [x] Contact form success message typo ("succssfully") — FIXED
- [x] `pnpm-workspace.yaml` missing `packages` field (broke `pnpm install`) — FIXED
- [x] Empty leftover `src/app/index.html` — DELETED
- [x] Missing `typecheck` script in package.json — ADDED

### 3. Verification (2026-12-24)

- [x] `npm run typecheck` — passed, no errors
- [x] `pnpm install --frozen-lockfile` — PASSED (lockfile regenerated after `@netlify/plugin-nextjs` was added)
- [x] `npm ci --dry-run` — PASSED (npm-based installs also work)
- [x] `npm run build` — SUCCESS: compiled in 4.3s, 21 routes generated
      (all 10 service detail pages prerendered, `/services` listing restored)

### 4. Remaining known issues

None outstanding. Notes for future sessions:

- `NEXT_PUBLIC_SITE_URL` and the social URL environment variables are optional;
  sensible defaults are used when absent.
- The dev-server platform error about Turbopack/WASM in captured diagnostics is a
  sandbox limitation, not a project problem — the production build succeeds.
