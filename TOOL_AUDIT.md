# AP Tools 2.0 — pre-upgrade audit

Baseline: GitHub `main` at `61a06ed9be37f42bcbf60d4c3545f8905dd2650d`. All 34 tests and the dependency-free static build passed before changes. Production is `dist/`, with relative ESM/CSS assets, hash navigation and a main-only Pages workflow. Canonical local source is the existing Build AP Consulting Tools project; no second repository or archive is created.

Recoverable reference: `backup/ap-tools-pre-v2-61a06ed`. Review branch: `feature/ap-tools-2`. Original financial modules, fixtures, original routes and all three legacy storage keys are retained. Legacy imports are previewed and explicitly approved in Settings; originals are never removed by migration.

| Original tool | Functionality/relevance and overlap | Destination/action | Migration and regression risk |
|---|---|---|---|
| Lead Generation | Funnel volume and revenue; overlaps revenue planning | Performance | Original formula/route/inputs retained; baseline fixtures |
| Client Profit Improvement | Contribution from better conversion; overlaps audits | Diagnostics | Reused, no formula rewrite; negative benefit and percentage-point tests |
| Consulting Pricing | Delivery cost and fee floor | Finance | Retained; 2.0 distinguishes cash cost/founder time; zero denominator tests |
| Business Launch Service | Historical formation economics; no longer flagship | Legacy compatibility route only | Code, presets and storage retained; removed from primary navigation, never deleted |
| Revenue Goal | Reverse funnel and outreach capacity | Performance | Retained; rounding/zero-rate regression |
| Workload & Capacity | Weekly/monthly allocation | Finance | Retained plus project/session overlap model; explicit period units |
| Client ROI | Ramp-up, investment and contribution | Diagnostics | Retained plus approved-proposal linkage; no sales-as-profit |
| Cash Flow | Dated forecast collections | Finance | Retained plus actual invoice/collection/expense ledger; never equates contracts and cash |
| Business Audit | Explainable weighted diagnostics | Diagnostics, central audit workflow | Ratings and original drafts preserved; provisional evidence tests |
| Proposal Generator | Editable templates/print/copy; formation presets obsolete for new offers | Proposal Studio | New GrowthOS/ProfitOS configuration; old generator recoverable via legacy route |
| Lead Scoring | Editable heuristic weights | Inline CRM qualification | Reuse weighted logic; unknown remains unknown; no closing probability |
| Client Savings | Separates capacity/cash/avoidance | Diagnostics | Reused; disjoint cost pools and downside/zero-investment tests |
| CRM Lite | Local leads, export/import, archive | Sales CRM/Today | Explicit idempotent copy migration; preserve original notes and IDs |
| AI Opportunity Finder | Rules-based process scoring | Diagnostics | Reused, no AI API; sensitive-data gates and ranking tests |

## Findings

- Existing financial logic is centralized in calculators/tool-logic and already tested. Audit reuses the profit calculator. Reusing these is safer than duplicating models.
- App, extension and router have separate in-memory caches. Cross-tool writes must reload storage; the new workspace uses a single transactional local envelope and leaves old keys intact.
- Existing drafts are useful modeling scratchpads, not operational saved records. Operational synchronization is triggered by explicit Save actions, not every draft keystroke.
- Formation offer presets remain in the recoverable legacy proposal/launch tools, but are excluded from the primary 2.0 proposal workflow.
- Browser-only records have no encrypted cloud protection. Google authorization needs an owner-supplied client ID and source URL. Connector access does not configure the public website's OAuth client.
- Output spreadsheet inspected through the connected account: AP Tools CRM, one existing tab `Sheet1` (1000 × 26 grid). No content, tabs, permissions or formats were changed. Production setup remains disabled until the owner confirms the schema plan.
- Current workflows do not execute on feature branches. Add a separate read-only PR test/build workflow; preserve main deployment unchanged.

## Boundaries

No destructive source removal, automatic message sending, production spreadsheet setup/write, deployment promotion or merging is performed as part of the review branch. Approval controls in the application distinguish local legacy migration, output schema setup, synchronization and recovery. Sheets write scopes are broader than one file; the application guard and viewer-only source account permissions provide additional protection.
