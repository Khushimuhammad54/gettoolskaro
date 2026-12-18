# GetToolKaro master QA

The checklist contains 853 cases. `master-results.json` records the local review and its limitations for each case. A partial result means only the checks described in the note were performed. Manual means the case still needs dedicated verification.

The production export built successfully. Chromium loaded all 95 advertised tool routes. The targeted regression suite passed 40 assertions, including selected validation, file, privacy, keyboard and viewport checks. Sixteen additional functional samples passed across 14 tools. The new tool tests cover discount calculations, QR downloads, WebP conversion, image compression, HEIC decoding, mocked job search, custom log bases and CV field labels. Set `HEIC_FIXTURE` to a local HEIC file to run the valid-image test. The decoder runs locally and is loaded only when needed.

## Reproduce

Build the export with the project's normal build command. Run these commands from the project root with Playwright and Chromium installed. Set `PW` to the Playwright module path and `CH` to the Chromium executable if needed.

```bash
node qa/run-master.cjs
node scripts/qa-regression.cjs
node scripts/qa-global.cjs
node scripts/qa-new-tools.cjs
node scripts/qa-functional.cjs
node scripts/qa-privacy.cjs
node scripts/qa-edge-cases.cjs
python3 scripts/qa-static.py
```

The route probe uses an intercepted local export and blocks external requests. Its output is `qa/route-probes.json`. Global and static checks write their results to `qa/global-results.json` and `qa/static-results.json`. The master results include additional reviewed evidence and are a snapshot.

The privacy test uses a simulated comments service. Feedback connects to Supabase only after selecting Load ratings and comments. Edge-case tests cover temperature conversion, category switching, untrusted text and filenames, and copy feedback.

Live HTTPS, hosting headers, external services, real mobile devices, assistive technology and the remaining manual or partial cases require further verification before release.
