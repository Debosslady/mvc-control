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

### 6. Static export image optimization fix (2026-12-25 session)

- [x] Original error: "Image Optimization using the default loader is not compatible
      with { output: 'export' }" on the hosted site (home page hero image).
- [x] Root cause: `next.config.mjs` had `output: 'export'` but no `images` setting, so
      Next.js kept routing images through its server-side optimizer, which does not
      exist on a static host.
- [x] Config inspected: `next.config.mjs` (module format `.mjs`; existing `headers()`
      security headers preserved; `output: 'export'` preserved).
- [x] Change: merged `images: { unoptimized: true }` into the existing config —
      no other property added, removed or altered; no component changes needed.
- [x] `npm run build` — PASSED; `out/` generated and verified: hero image
      (`engr1.jpg`), client logos and service images all present in the export;
      zero references to the server-based image optimizer in the built HTML.
- [x] Remaining issues: none.

### 4. MetaMask & image warning fix (2026-12-25 session)

- [x] Investigated MetaMask error: NO wallet code exists anywhere in the project
      (zero matches for `ethereum` / `metamask` / `eth_requestAccounts` in `src/`).
      The error stack trace originates from `chrome-extension://.../scripts/inpage.js` —
      the visitor's own MetaMask browser extension, not this site. No code change
      possible or needed; the site cannot cause or fix a third-party extension error.
- [x] Image warnings root cause: client logos in the home-page carousel and the
      clients page were the only images using fixed `width`/`height` props while CSS
      resized one dimension (`height: 110px` / `95px` wrappers), triggering Next.js
      "width or height modified, but not the other" warnings.
- [x] Fixed: both logo spots now use `fill` + positioned parent + `object-fit: contain`
      (same pattern as the rest of the site). Files: `src/components/home-sections.tsx`,
      `src/app/clients/page.tsx`, `src/app/globals.css` (`.mvc-partners-logo-wrapper`,
      `.mvc-partners-logo`, `.client-logo` now positioned; removed obsolete
      `.client-image` rule and dead `.mvc-partners-logo` sizing).
- [x] All other `<Image>` usages audited: every one already uses `fill` with sized
      parents — no other warnings possible.
- [x] `npm run typecheck` — PASSED, no errors
- [x] `npm run build` — PASSED, all 21 routes generated

### 5. Our Direction mobile overflow and favicon fix (2026-12-25 session)

- [x] Root cause identified: the `@media (max-width: 820px)` rule hid the heading's
      `<br>` elements, causing the long Our Direction heading to remain one oversized
      line and expand the mobile grid.
- [x] Restored heading line breaks on mobile and added `min-width: 0` to all vision
      grid children so headings and card text cannot expand their grid columns.
- [x] Registered the uploaded MVC logo at `/logo.jpeg` as the browser icon, shortcut
      icon and Apple touch icon in the root metadata.
- [x] `npm run typecheck` — PASSED, no errors.
- [x] `npm run build` — PASSED; static `out/` generated.
- [x] Verified `out/logo.jpeg` exists and the generated homepage references `logo.jpeg`
      six times in its icon metadata.

### 6. Remaining known issues

None outstanding. Notes for future sessions:

- `NEXT_PUBLIC_SITE_URL` and the social URL environment variables are optional;
  sensible defaults are used when absent.
- The dev-server platform error about Turbopack/WASM in captured diagnostics is a
  sandbox limitation, not a project problem — the production build succeeds.
