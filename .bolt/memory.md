# Project memory

## Product intent & audience

- Next.js multi-page corporate/service site (~21 routes): home, about, services listing + 10 service detail pages, clients, contact, privacy, terms, not-found.
- User's ongoing goal: continuous quality improvement of the existing project (no rebuilds) — responsiveness, typography, Tailwind usage, metadata/SEO, code quality — while preserving existing routes, integrations, and business functionality.

## Brand personality & voice

- Professional, polished business tone; contact form has user-facing success copy (typo was fixed — keep copy accurate).

## Visual design & UX direction

- Mobile-first responsive: all card types (capability, service, value, client, partner, about-capability) must render full-width single-column on mobile; tablet (~820px) acts as an intermediate breakpoint toward multi-column.
- Global horizontal-overflow protection in place; watch hero stamp and grids as known overflow risks at narrow/tablet widths.
- Styling via shared `globals.css` custom classes/media queries layered with Tailwind; avoid duplicate or conflicting CSS blocks (a ~420-line duplicate previously forced cards back to 2 columns on phones).
- Paragraph typography must be professional and readable, especially larger sizes on desktop — avoid small mobile body font sizes.
- Social-share/OG images referenced by path; verify image filenames carefully (a `.jpgg` typo occurred before).

## Decisions, constraints & rationale

- Maintain `UPDATE_PROGRESS.md` as the source of truth for update progress; on any resumed session, re-verify its claims against actual code — it previously over-claimed completed fixes.
- Update-in-place philosophy: preserve project architecture and existing styles; Tailwind preferred for new styling.
- Dead/leftover files are removed (e.g., duplicate `header.tsx`, empty `index.html`); avoid duplicate element IDs (e.g., `id="top"` in header/footer).
- `typecheck` script added to `package.json`; completion gate: TypeScript clean + successful `npm run build`.
- Site is deployed to Netlify via a `netlify.toml` added to the project.
- Netlify deploy previously failed at dependency install: `@netlify/plugin-nextjs` was in dependencies but the lockfile was out of date. Fix: regenerate the lockfile to match the dependency list; strict install then passes. When adding/removing dependencies, always regenerate the lockfile.
- Lockfile state matters for deploy: verify strict installs work for both pnpm and npm, since Netlify may pick either.
- `packageManager: pnpm@12.3.4` pinned in `package.json`; non-standard keys exist in `pnpm-workspace.yaml` — possible friction points if deploys fail again.
- Optional env vars: `NEXT_PUBLIC_SITE_URL` and social links fall back to sensible defaults; site URL config should not be hardcoded where env override exists.
- pnpm workspace config fixed; Turbopack dev-server error in sandbox is a platform limitation, not a project bug — production build is the verification standard.
- Final reports must be factual: list pages/components updated, fixes, files changed, remaining issues, check/build results — never fabricate test results.

## Open questions & assumptions

- Exact brand/design system not documented in memory; infer from existing styles.
- `.bolt/prompt` currently provides no global instructions; none established so far.