# AP Consulting Tools 2.0 — persistent implementation progress

## Objective and fixed requirements
Upgrade the existing dependency-free Pages application into Today, CRM, Diagnostics, Proposals, Clients, Finance and Performance. Preserve all financial modules and legacy records. Working data stays browser-local; explicitly saved outputs may synchronize only to the designated AP Tools CRM spreadsheet. Master source is always read-only. Communications remain manual. Two configurable program names share one standard price; $3,995 remains proposed, not approved. Projects span 30 days and include four 60-minute sessions with unapproved timing left unscheduled.

## Recovery state
- Canonical source: `C:\Users\user\OneDrive\Desktop\ChatGPT\Codex\Build AP Consulting Tools\outputs\Business-calculator`.
- Latest main: `61a06ed9be37f42bcbf60d4c3545f8905dd2650d`.
- Recovery branch: `backup/ap-tools-pre-v2-61a06ed`.
- Feature branch: `feature/ap-tools-2` (remote currently still at baseline; local additions pending checkpoint).
- This canonical folder has no `.git` directory; the remote GitHub connector is used for commits/branches. The older Documents repository was not moved, reset or cleaned.

## Completed
- Full original/resume specification read; canonical inventory checked.
- Repository structure, existing formulas, storage, routes and main-only deployment inspected. Baseline 34/34 tests and build pass.
- Remote backup and feature branches created without changing main.
- `TOOL_AUDIT.md` records all 14 tool destinations, overlaps, migration needs and risks.
- `dist/v2-data.mjs`: schema 2 local records, atomic envelope writes, stale-tab detection, explicit idempotent legacy migration, backup validation, versioned records and pending queue.
- `dist/v2-sheets.mjs`: memory-only GIS token flow, read-only source adapter, exact output allowlist, explicit missing-tab setup, header checks, RAW values, record-ID lookup, revision conflict checks, readback verification and bounded queue retries.
- `dist/v2-domain.mjs`: deterministic follow-ups, eligibility/opt-out controls, priority explanations, duplicate candidates, EN/ES templates, project/session generation, KPI-compatible economics, capacity and weekly scorecard models.
- `tests/v2.test.mjs` added; targeted test run in progress when this checkpoint was written (collect session 32438 if still available).

## External status and boundaries
Connected-account inspection found AP Tools CRM with one existing tab `Sheet1`; no spreadsheet content or permissions were changed. Source URL and public web OAuth client ID are missing. Website OAuth is not configured by connector access. No production setup approval or real operational write has occurred. Keep both disabled. Use mocked tests for source mutation rejection; never attempt a production source write.

## Current phase / next task
Collect and fix targeted v2 tests. Then implement the seven-workspace UI and Settings with explicit migration/setup confirmations, source tab/header mapping, record editors, message drafts and Today queue. Connect existing calculators via compatibility routes rather than rewriting formulas. Add a PR-only CI workflow, comprehensive tests, setup guide and final implementation report. Commit a recoverable checkpoint to the feature branch and prepare a PR. Do not merge or deploy the review branch without approval.

## Pending verification
Browser UI/mobile/print testing; mock synchronization and conflict tests completion; all regression tests and production build after UI wiring. No v2 UI, real OAuth connection, source refresh, output setup or production deployment is claimed complete yet.

## Remaining business decisions
Final program names and pricing, $3,995 approval, payment terms, session timing, exclusions and target-customer thresholds. Keep editable/proposed until approved. No guarantees are introduced.
