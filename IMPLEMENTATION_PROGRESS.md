# AP Consulting Tools 2.0 — current implementation progress

## Current authorized finishing checkpoint
The final owner prompt supplies source URL, public OAuth client ID, output setup approval, merge authorization and deployment authorization. Earlier statements below about missing configuration or lack of merge authorization are historical and superseded.

- Canonical source: `C:\Users\user\OneDrive\Desktop\ChatGPT\Codex\Build AP Consulting Tools\outputs\Business-calculator`.
- Existing PR #1 remains open on feature/ap-tools-2; parent 03c033983eb4b31d7fbe925f3d0fa5050d9e0ae6. Final changes are being committed for CI before merge.
- Supplied public OAuth ID and source ID are application defaults. Empty prior connection settings adopt defaults without replacing owner business settings or records.
- Source metadata verified (33 tabs). Bounded read verified the nine actual Master Lead List headers. Default maps Business Name, Phone Number, Email Address, Website and Consulting Notes; absent fields are not invented. No actual business data is committed.
- Fixed source-ID rejection supplements the output allowlist. Source adapter remains read-only. No source mutation was attempted.
- All 13 canonical operational tabs created in AP Tools CRM. Every header authenticated-readback verified. New headers frozen and styled; numeric formats applied. Sheet1 remains; its bounded A1:Z20 cell snapshot is unchanged. Repeated metadata planning finds no missing tabs.
- Isolated connector integration tab tested create, readback, update, repeat update without duplication, and formula-like literal text. Only this newly created test tab was removed. This does NOT verify website OAuth or application live synchronization.
- Website connection status now requires a successful authenticated API response; callback alone is insufficient. Tokens remain in memory. Owner website OAuth interaction still pending.
- Research Inbox adds industry/priority filters, retaining search, selection, duplicate checks and explicit promotion. No prospects were promoted in production for testing.
- Tests: 66/66 pass after integration defaults and guards; production static build passes. Final status/print regression check passes 66/66 after updating the OAuth test to require API verification before connected status.
- Print CSS now defaults to US Letter, wraps report text and tables, repeats table headers, avoids splitting rows and keeps headings with following text. Six fictional HTML QA fixtures use the actual proposal/results renderers and a table stress fixture. Headless Chrome print commands returned without PDF files, so saved PDFs, pagination, audit reports and A4 selection remain UNVERIFIED. No successful PDF verification is claimed.
- Production merge/deployment and actual website browser inspection remain pending. Keep app usable locally if Google interaction is needed.

## Exact next action
Commit final changes to existing feature branch; require green CI; mark existing PR ready and merge. Verify Pages run and production UI. Use production Google controls, request owner interaction only for actual popup. Complete website source/read/write/idempotency checks after successful authorization. Generate and inspect saved PDFs if browser tooling permits.

## Earlier implementation audit history (superseded where noted above)

# AP Consulting Tools 2.0 — persistent implementation progress

## Objective and fixed requirements
Upgrade the existing dependency-free Pages application into Today, CRM, Diagnostics, Proposals, Clients, Finance and Performance. Preserve all financial modules and legacy records. Working data stays browser-local; explicitly saved outputs may synchronize only to the designated AP Tools CRM spreadsheet. Master source is always read-only. Communications remain manual. Two configurable program names share one standard price; $3,995 remains proposed, not approved. Projects span 30 days and include four 60-minute sessions with unapproved timing left unscheduled.

## Recovery state
- Canonical source: `C:\Users\user\OneDrive\Desktop\ChatGPT\Codex\Build AP Consulting Tools\outputs\Business-calculator`.
- Latest main: `61a06ed9be37f42bcbf60d4c3545f8905dd2650d`.
- Recovery branch: `backup/ap-tools-pre-v2-61a06ed`.
- Feature branch: `feature/ap-tools-2` (latest implementation 506cd8107a9c1784a8151892f203c6443bac21f9; draft PR https://github.com/aarondpana/Business-calculator/pull/1).
- This canonical folder has no `.git` directory; the remote GitHub connector is used for commits/branches. The older Documents repository was not moved, reset or cleaned.

## Completed
- Full original/resume specification read; canonical inventory checked.
- Repository structure, existing formulas, storage, routes and main-only deployment inspected. Baseline 34/34 tests and build pass.
- Remote backup and feature branches created without changing main.
- `TOOL_AUDIT.md` records all 14 tool destinations, overlaps, migration needs and risks.
- `dist/v2-data.mjs`: schema 2 local records, atomic envelope writes, stale-tab detection, explicit idempotent legacy migration, backup validation, versioned records and pending queue.
- `dist/v2-sheets.mjs`: memory-only GIS token flow, read-only source adapter, exact output allowlist, explicit missing-tab setup, header checks, RAW values, record-ID lookup, revision conflict checks, readback verification and bounded queue retries.
- `dist/v2-domain.mjs`: deterministic follow-ups, eligibility/opt-out controls, priority explanations, duplicate candidates, EN/ES templates, project/session generation, KPI-compatible economics, capacity and weekly scorecard models.
- `tests/v2.test.mjs`: 28 new targeted tests pass. With the original suite, 62 checks pass.
- Seven-workspace UI is implemented and locally browser-tested, including fictional CRM/contact/proposal/project lifecycle flows, four sessions, financial scenarios and 390-pixel layouts.
- Google setup instructions, implementation report, PR-only verification workflow and compatibility reset hooks are implemented.

## External status and boundaries
Connected-account inspection found AP Tools CRM with one existing tab `Sheet1`; no spreadsheet content or permissions were changed. Source URL and public web OAuth client ID are missing. Website OAuth is not configured by connector access. No production setup approval or real operational write has occurred. Keep both disabled. Use mocked tests for source mutation rejection; never attempt a production source write.

## Current phase / next task
Review/setup phase. All 62 automated checks and the static build pass locally. Draft PR #1 is open; verify its independent test/build check. Latest relevant implementation commit: 506cd8107a9c1784a8151892f203c6443bac21f9. Do not merge/deploy or activate production spreadsheet writes. After review, the exact next external tasks are owner Google Cloud setup, source URL configuration, production schema setup approval and authorized live integration verification.

## Tested and remaining verification
Local UI/mobile checks and mock adapter tests passed. A calculator-reset decoration issue was observed and corrected; pricing breakdown remains after reset. Native print timed out in the embedded browser: saved PDF output/pagination remain unverified. Real OAuth, source refresh, output setup and production synchronization are NOT configured or verified. No 2.0 production deployment is claimed.

## Verified review checkpoint
- Draft PR: https://github.com/aarondpana/Business-calculator/pull/1
- Latest implementation commit: 506cd8107a9c1784a8151892f203c6443bac21f9
- Independent PR test/build run: https://github.com/aarondpana/Business-calculator/actions/runs/51846676942 — completed successfully.
- Next external task: configure the owner web OAuth client and source URL, explicitly approve output setup, and perform an authorized live integration test. Then review/merge the PR; do not auto-promote.

## Remaining business decisions
Final program names and pricing, $3,995 approval, payment terms, session timing, exclusions and target-customer thresholds. Keep editable/proposed until approved. No guarantees are introduced.
