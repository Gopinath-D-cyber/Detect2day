# BrainstormDF — Vercel-ready website

This package is prepared as a **static Vercel deployment**. It avoids treating the browser's `app.js` as a server function, which caused the `FUNCTION_INVOCATION_FAILED` error.

## Deploy (easy steps)

1. Extract this ZIP.
2. Upload the files and folders inside `BrainstormDF-Vercel-Ready` to the root of your GitHub repository (not the outer ZIP folder).
3. Commit and push to GitHub.
4. In Vercel, import or redeploy that repository.
5. In **Settings → Build & Development Settings**, set:
   - Framework Preset: **Other**
   - Build Command: **Override OFF** / leave empty
   - Output Directory: `public`
   - Install Command: leave default (there are no dependencies)
6. Redeploy. Open the generated `.vercel.app` URL.

`vercel.json` already sets the output directory to `public`.

## Included features

Dashboard, case record management, phishing URL/file heuristic checker, incident timeline, reports, and browser-side data storage.

## Important data note

This is a static deployment. Case records are stored in the visitor's browser (`localStorage`), so changes stay in that browser and are not shared across users or devices. Clearing browser data can remove them. Use the app's export/import controls to back up records. For shared, permanent case storage, connect a hosted database and authentication before using real case data.

## Phishing detector note

The detector uses local heuristics. It is not antivirus software and cannot guarantee that a link or file is safe.
