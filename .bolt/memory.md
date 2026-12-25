# Project memory

## Product intent & audience

- Corporate marketing site for an energy/oil & gas services company (clients include Ahy Group, Agip, Addax Petroleum, Ponticelli, Seadrill, LNG, Nestoil); MVC branding/favicon.
- Built with Next.js static export; ~21 routes including home (client logo carousel, "Our Direction" cards section) and a Clients page (logo grid).
- No wallet/Web3 features exist in the codebase despite PRD requests mentioning MetaMask; site is fully browsable without wallet interaction.

## Brand personality & voice

- Professional corporate tone appropriate for an energy-sector services company.

## Visual design & UX direction

- Established image pattern: Next.js `Image` with `fill` + positioned parent + `object-fit: contain` — prefer this for new/edited images; never distort logos, preserve aspect ratios.
- Responsive across mobile/tablet/desktop; mobile overflow bugs should be fixed at the source (e.g., CSS hiding heading `<br>` breaks caused unbreakable wide grid items) — add min-width protection to grid children where needed.
- Company logo (`public/logo.jpeg`, MVC) is used as favicon, shortcut icon, and Apple touch icon.

## Decisions, constraints & rationale

- MetaMask "error" diagnosed as visitor's own extension (`chrome-extension://…/inpage.js`), not site code; no wallet handling added — fabricating one was rejected as misleading.
- Structure preservation is a hard constraint: no restructuring, no renames, minimal targeted changes only.
- Do not hardcode localhost URLs; solution must be hosting-environment agnostic.
- Progress/resumability tracked in `UPDATE_PROGRESS.md` (inspected files, fixes, outstanding tasks, build status).
- Verification standard: TypeScript check plus `npm run build` must actually pass before declaring done (latest build passed, 21 routes, favicon verified in `out/` output).

## Open questions & assumptions

- Why the PRD demanded wallet fixes for a site with no wallet code — possibly a template PRD; confirm whether wallet features are planned.
- Whether the user accepts "extension-caused error" as the resolution or expects wallet integration.
- Confirm favicon renders correctly and mobile Our Direction layout holds on the deployed site (browser console check).