# Project memory

## Product intent & audience

- Corporate marketing site for an energy/oil & gas services company (clients include Ahy Group, Agip, Addax Petroleum, Ponticelli, Seadrill, LNG, Nestoil).
- Built with Next.js; content includes home page (client logo carousel) and a Clients page (logo grid), ~21 routes total.
- No wallet/Web3 features exist in the codebase despite PRD requests mentioning MetaMask.

## Brand personality & voice

- Professional corporate tone appropriate for an energy-sector services company.

## Visual design & UX direction

- Established image pattern: Next.js `Image` with `fill` + positioned parent + `object-fit: contain` — used site-wide; prefer this for new/edited images.
- Client logos must not be distorted; preserve original aspect ratios; responsive across mobile/tablet/desktop.
- Site must remain fully browsable without any wallet interaction.

## Decisions, constraints & rationale

- MetaMask "error" diagnosed as originating from the visitor's own extension (`chrome-extension://…/inpage.js`), not site code; no wallet handling was added — fabricating one was rejected as misleading.
- Structure preservation is a hard constraint: no restructuring, no renames, minimal targeted changes only.
- Do not hardcode localhost URLs; solution must be hosting-environment agnostic.
- Progress/resumability is tracked in `UPDATE_PROGRESS.md` (inspected files, fixes, outstanding tasks, build status).
- Verification standard: TypeScript check plus `npm run build` must actually pass before declaring done (last build succeeded, 21 routes).

## Open questions & assumptions

- Why the PRD demanded wallet fixes for a site with no wallet code — possibly a template PRD; confirm whether wallet features are actually planned.
- Whether the user accepts "extension-caused error" as the resolution or expects wallet integration to be added.
- Image warning disappearance on the deployed site still needs post-deploy confirmation in the browser console.