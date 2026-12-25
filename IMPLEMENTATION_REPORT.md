# AP Consulting Tools 2.0 — implementation report

## Status

**Implemented:** static seven-workspace application; versioned operational records; explicit legacy migration; guarded source/output adapters; GIS authorization UI; read-only source tab/header mapping; pending queue with bounded retries and conflicts; Today actions; CRM qualification and manual EN/ES communications; diagnostic tool consolidation and impact scenarios; versioned proposals with individual quote approval; 30-day client projects, tasks, four sessions and KPI records; finance ledger/project economics/capacity; weekly scorecards; backup/recovery; compatibility routes and recoverable legacy formation interface.

**Tested:** baseline 34 tests before changes; 28 new data/domain/adapter tests currently pass. Local browser preview loaded all seven workspaces plus Settings without captured console errors and without horizontal document overflow at 390 px. Fictional local QA exercised CRM creation, Spanish draft preparation (no sending), actual-outcome logging and follow-up queue display, individually approved won proposal creation, explicit project conversion, four 60-minute unscheduled sessions, financial scenario calculations and pricing cash-versus-founder-labor distinction. No fictional data was written to the production spreadsheet.

**Configured:** exact output allowlist; America/Denver default business timezone; two shared-price program configurations; 30-day/four-session structure; proposed day 2/4/7 follow-up offsets; feature branch and pre-upgrade backup branch. The proposed $3,995 price is not an approved business policy.

**Awaiting authorization/configuration:** Master Lead List URL, Google Cloud web OAuth client ID/consent configuration, website account authorization, explicit output schema setup and synchronization enablement, review/merge approval. Connected-account metadata inspection is not website OAuth verification.

**Not performed:** production spreadsheet mutation, permission/sharing changes, automated customer communications, external case-study publication, merge into main or 2.0 production deployment. No backend, new repository, paid AI API or hosted CRM service was introduced. Real OAuth expiration/write/recovery tests require owner configuration and an authorized test environment. Actual exported PDF pagination remains to be reviewed; browser print styles and controls are implemented.

## Audit and consolidation

See TOOL_AUDIT.md for the complete 14-tool matrix. Existing `dist/calculators.mjs`, `dist/tool-logic.mjs`, schema modules and original baseline fixtures remain authoritative. Lead Generation/Revenue Goal live under Performance; profit/audit/savings/AI/ROI under Diagnostics; pricing/capacity/cash under Finance; qualification is inline in CRM; proposals use the new Studio; Launch remains only via `#legacy/launch`. All original hash URLs remain supported. Old `#proposal` opens the new Studio, with original proposal code/drafts recoverable at `#legacy/proposal` and the preserved legacy key.

## Files and architecture

- New `dist/v2-data.mjs`: local schema, atomic envelope, record versions, migration, queue and backups.
- New `dist/v2-sheets.mjs`: memory-only GIS auth; source read adapter; allowlisted output adapter; schema/ID/version guards; verified upserts; bounded retries.
- New `dist/v2-domain.mjs`: follow-ups, qualification/priority, duplicate candidates, bilingual templates, projects, finance, scenarios, ranking and scorecards.
- New `dist/v2-ui.mjs`, `dist/v2-main.mjs`, `dist/v2.css`: workspaces, reusable editors, navigation, report views and Settings.
- Existing app/extension receive small compatibility hooks so internal resets restore workspace decorations. Financial formulas are not rewritten.
- `dist/index.html`, `build.mjs`, `package.json` use the new entry/assets/test suite. Main-only `.github/workflows/deploy.yml` is retained; separate `.github/workflows/review.yml` runs test/build on PRs without publishing.
- `tests/v2.test.mjs`, TOOL_AUDIT.md, GOOGLE_SETUP.md and IMPLEMENTATION_PROGRESS.md document and verify this upgrade.

## Data migration and sync decisions

The new key is `ap-consulting-workspace-v2`. Legacy keys are not automatically rewritten or removed. Settings previews migration and requires confirmation; migration copies compatible leads/scenarios, retains IDs/notes and skips existing IDs on repeat. No actual owner records were migrated by this development session. Schema-2 backups restore operational records after validation, reset output setup/sync for review, and leave original legacy keys unchanged. Exported backups include the legacy raw strings for separate recovery.

Only explicit operational Save actions enqueue records. Scratch calculation drafts remain local and do not synchronize every keystroke. Sheets rows use stable IDs and versions, with fresh header/row lookup and literal RAW cell values. Unknown columns and formulas are not overwritten; conflicts block for manual resolution/recovery. There is no transaction or cross-device real-time guarantee. The intended operator must serialize edits during synchronization.

## Google Sheets status

AP Tools CRM was inspected live and contains one existing `Sheet1` tab. No production cells, tabs, formats or permissions were changed. Source is not configured. Output setup is not activated. GOOGLE_SETUP.md provides exact Google Cloud/origin/consent steps and explains broad scope permissions, source Viewer/output Editor roles, token expiry, per-file guards and recovery limitations.

## Remaining business decisions

Approve final names and one standard fee for both programs; decide whether $3,995 is approved; agree session placement relative to implementation; approve payment terms, detailed scope/exclusions and target-client thresholds. Individually approved quotes never silently update standard pricing. Proposal finalization and project creation require explicit owner confirmation.

## Review and deployment

The existing production URL remains https://aarondpana.github.io/Business-calculator/ and remains on main until the PR is reviewed and merged. The development preview is a QA tool only; the deployed build never requires localhost or the laptop to remain online. Feature branch: `feature/ap-tools-2`; recoverable baseline: `backup/ap-tools-pre-v2-61a06ed`. Latest commits and exact next tasks are maintained in IMPLEMENTATION_PROGRESS.md.
