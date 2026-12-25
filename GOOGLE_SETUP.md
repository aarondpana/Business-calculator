# Google Sheets setup and approval checklist

The static application is implemented, but its live Google connection is **not configured** until the owner supplies a web OAuth client ID and the private Master Lead List URL. Access through the ChatGPT Drive connector is separate from authorization on the public website.

## Google Cloud configuration

1. Create/select a Google Cloud project owned by the business. Enable **Google Sheets API**.
2. Configure the Google Auth Platform consent screen and support information. For external testing, add the intended operator as a test user. Complete Google's applicable verification/review before broader distribution; do not bypass consent warnings.
3. Create an OAuth 2.0 client of type **Web application**. Add the JavaScript origin `https://aarondpana.github.io` (no `/Business-calculator` path). For optional local QA, add the exact localhost origin separately. The GIS token model uses a popup, not a backend redirect or client secret.
4. Copy only the public `...apps.googleusercontent.com` client ID into app Settings. Never add a client secret, service-account key or access token to source, browser storage or Sheets.
5. Configure the source spreadsheet URL. Source must differ from the allowlisted output `18Dhmz63mlmjnH-gDczkRlb1Ac2VPJ17HDvtYHzACCYg`.
6. Choose **Prepare Google sign-in**, then **Authorize source reads**. Select tabs, inspect their actual headers, map Company Name plus only necessary fields, and refresh. Where possible the operator's account should have Viewer access on the source and Editor access on AP Tools CRM.
7. Request **Authorize output access** only when ready. Inspect the output setup plan. Approving setup creates only missing operational tabs and their headers. Existing tabs including `Sheet1`, unrelated columns, formulas and sharing are preserved; conflicting managed schemas stop setup instead of being overwritten.
8. Enable synchronization separately in Settings. Explicitly saved operational records queue locally and synchronize only when the app is open, online and authorized. Use **Sync now** to verify readback and inspect pending/blocked records.

The output table set is CRM_Leads, Activity_Log, Follow_Ups, Business_Audits, Opportunities, Proposals, Client_Projects, Project_Tasks, Client_Sessions, KPI_Tracking, Financial_Records, Weekly_Scorecard and Settings. Each has named structured columns, stable ID/version/timestamps and a literal `_json` recovery payload. No credentials or draft keystrokes are synchronized. The safety bound is 2,000 operational records per tab and 2,000 source rows per selected tab; exceeding it requires a reviewed storage decision rather than silent truncation.

## Permissions and limitations

- GIS uses `spreadsheets.readonly` for source reads. Output authorization requests the standard `spreadsheets` scope. That scope may cover multiple accessible spreadsheets; it is **not** a per-spreadsheet or per-tab restriction. Every mutation in the app checks the exact output ID and rejects the source ID. Viewer-only source permissions provide stronger external protection.
- Tokens remain in a closure in memory. Reload/expiry requires a new user-driven authorization gesture. Disconnect revokes the current token and clears in-memory authorization. There is no refresh token storage and no promise of unattended/background synchronization.
- Private spreadsheets are never made public. A publicly hosted application does not allow an unauthorized visitor to fetch private Sheets data; the API requires that visitor's authorized Google access. Local records remain readable by someone with the same browser profile, and GitHub Pages repositories under the same origin share browser-origin storage boundaries.
- Writes use `RAW` literal values. Owned cells are updated by fresh ID/header lookup, never permanently remembered row positions. Unknown columns are not touched. Managed formula/header conflicts stop writes. Ambiguous retries reread IDs/versions/payloads before trying again.
- Sheets has no multi-row transaction or compare-and-swap guarantee. The app checks revisions and row/header identity immediately before writing, then verifies persistence. Simultaneous edits can still race. Use one primary operator; pause other editors during sync. Blocked conflicts require explicit remote recovery or reviewed manual resolution. No full real-time cross-device synchronization is claimed.
- Temporary failures receive at most three attempts with bounded backoff. Offline or expired authorization leaves work pending; no success is simulated. Recovery reads the designated output and requires explicit confirmation before replacing matching local records.

## Current live inspection

Connected-account metadata inspection verified AP Tools CRM with one pre-existing tab, `Sheet1` (1000 rows × 26 columns), locale en_US, spreadsheet timezone Etc/GMT. No production content, tabs, permissions or formatting were modified. Application timestamps are UTC with configurable business-timezone display, initially America/Denver; the spreadsheet timezone is not changed automatically.

## Test plan before enabling production writes

Use an explicitly authorized separate test environment for end-to-end OAuth/error/write verification; never populate the production output with fictional records. This build uses mocked source/output adapters for destructive/unauthorized scenarios. Verify token expiry/reconnect, account access, output schema plan, one real approved saved record, readback, retry deduplication and recovery. Export a local backup first. The application does not automatically migrate legacy local records or activate output writes before the corresponding confirmation.

Official references: [GIS token model](https://developers.google.com/identity/oauth2/web/guides/use-token-model), [Sheets scopes](https://developers.google.com/workspace/sheets/api/scopes), [values.update](https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets.values/update).
