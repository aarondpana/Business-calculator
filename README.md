# AP Consulting Tools 2.0 — review branch

The `feature/ap-tools-2` branch upgrades the existing static site into Today, CRM, Business Diagnostics, Proposals, Clients, Finance and Performance. Main/production is unchanged until owner review and merge. No production spreadsheet writes are activated by this branch.

Run `npm test` (62 checks) and `npm run build`; no dependencies or installation are required. Production output stays in `dist/`, uses relative assets and hash routes, and deploys through the existing main-only GitHub Pages workflow. The PR verification workflow only tests/builds; it does not publish.

Start with [IMPLEMENTATION_PROGRESS.md](IMPLEMENTATION_PROGRESS.md), [IMPLEMENTATION_REPORT.md](IMPLEMENTATION_REPORT.md), [TOOL_AUDIT.md](TOOL_AUDIT.md), and [GOOGLE_SETUP.md](GOOGLE_SETUP.md). The new operational key is `ap-consulting-workspace-v2`. Legacy migration, backup recovery, output setup and synchronization require the corresponding explicit owner actions. Source research is read-only; operational writes are allowlisted to the designated AP Tools CRM spreadsheet. Real website OAuth remains unconfigured until the owner supplies its public client ID and source URL.

The original fourteen-tool documentation follows as historical reference. Original code, financial formulas, saved keys and compatibility routes are preserved; business formation is no longer a primary offer. Both current programs share one standard-price setting, and $3,995 remains a proposed default until approved.

## Previous fourteen-tool release

Fourteen dependency-free consulting tools for Aaron Pastrana Consulting.

- Live: https://aarondpana.github.io/Business-calculator/
- Repository: https://github.com/aarondpana/Business-calculator
- Hosting: GitHub Pages, automatically deployed from main by `.github/workflows/deploy.yml`.

## Tools

Sales & Client Acquisition: Lead Generation, Lead Scoring, CRM Lite, Proposal Generator.

Consulting & Business Diagnostics: Business Audit, Client Savings Estimator, AI Opportunity Finder, Client Profit Improvement, Client ROI.

Financial & Business Management: Consulting Pricing, Business Launch Service, Revenue Goal, Workload & Capacity, Cash Flow.

## Develop and verify

Use Node.js 22 or newer. No dependencies or install step are required.

```sh
npm test
npm run build
```

`dist/` is the static production source and output. All asset URLs are relative and navigation uses hashes, so the repository base path and refreshed routes need no rewrites. Release tags on changed UI assets avoid stale browser modules after an upgrade.

## Local data and financial conventions

Original calculator scenarios retain `ap-consulting-tools-v1`. New drafts and process rankings use `ap-consulting-tools-extension-v1`; CRM records use `ap-consulting-crm-v1`. Everything stays in the browser profile, does not synchronize across devices, and may be permanently lost if browser data is cleared. Local storage is not secure cloud storage. Use non-sensitive test data and export backups regularly. Clear-all requires confirmation; no client records are sent to GitHub or third-party APIs.

Defaults in the original calculators are fictional. All financial estimates are USD, not guarantees. New cash-savings estimates exclude capacity value and future cost avoidance. Scoring is a transparent heuristic, not a closing probability. The AI Opportunity Finder uses rules, not a trained model. Audit and proposal PDF export uses the browser print dialog; review the output before client delivery.

See [UPGRADE.md](UPGRADE.md) for model assumptions, storage limits, validation, browser checks and future cloud CRM requirements. No cloud backend is implemented.
