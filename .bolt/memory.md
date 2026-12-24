# Project memory

## Product intent & audience

- Next.js multi-page corporate/service site (~21 routes): home, about, services listing + 10 service detail pages, clients, contact, privacy, terms, not-found.
- User's ongoing goal: continuous quality improvement of the existing project (no rebuilds) — responsiveness, typography, Tailwind usage, metadata/SEO, code quality — while preserving existing routes, integrations, and business functionality.

## Brand personality & voice

- Professional, polished business tone; contact form has user-facing success copy (typo was fixed — keep copy accurate).
- Site includes an "Our Direction" home section (vision/mission framing) with numbered labels like "01 / VISION".

## Visual design & UX direction

- Mobile-first responsive: all card types (capability, service, value, client, partner, about-capability, direction) must render full-width single-column on mobile; tablet (~820px) acts as an intermediate breakpoint toward multi-column.
- Global horizontal-overflow protection in place; watch hero stamp, grids, and oversized decorative letters as known overflow risks at narrow/tablet widths.
- Styling via shared `globals.css` custom classes/media queries layered with Tailwind; avoid duplicate or conflicting CSS blocks (a ~420-line duplicate previously forced cards back to 2 columns on phones).
- "Our Direction" section restyled: lead "OUR DIRECTION" column uses the light grey background; vision/mission cards use red brand background with white text (heading, description, and decorative letter all adapted for contrast).
- Paragraph typography must be professional and readable, especially larger sizes on desktop — avoid small mobile body font sizes.
- Social-share/OG images referenced by path; verify image filenames carefully (a `.jpgg` typo occurred before).

## Decisions, constraints & rationale

- Maintain `UPDATE_PROGRESS.md` as the source of truth for update progress; on any resumed session, re-verify its claims against actual code — it previously over-claimed completed fixes.
- Update-in-place philosophy: preserve project architecture and existing styles; Tailwind preferred for new styling.
- Dead/leftover files are removed (e.g., duplicate `header.tsx`, empty `index.html`); avoid duplicate element IDs (e.g., `id="top"` in header/footer).
- `typecheck` script added to `package.json`; completion gate: TypeScript clean + successful `npm run build`.
- Site is deployed to Netlify via `netlify.toml`. Deploy previously failed on strict install due to an out-of-date lockfile after dependency changes — always regenerate the lockfile when adding/removing dependencies; verify strict installs for both pnpm and npm.
- `packageManager: pnpm@12.3.4` pinned in `package.json`; non-standard keys exist in `pnpm-workspace.yaml` — possible friction points if deploys fail again.
- Optional env vars: `NEXT_PUBLIC_SITE_URL` and social links fall back to sensible defaults; site URL config should not be hardcoded where env override exists.
- pnpm workspace config fixed; Turbopack dev-server error in sandbox is a platform limitation, not a project bug — production build is the verification standard.
- Final reports must be factual: list pages/components updated, fixes, files changed, remaining issues, check/build results — never fabricate test results.
- No visual preview is available in this environment; ask the user to confirm restyles in preview (e.g., the exact red shade for the vision cards).

## Open questions & assumptions

- Exact brand/design system not documented; infer from existing styles. Red shade for vision cards not yet user-confirmed.
- `.bolt/prompt` currently provides no global instructions; none established so far.