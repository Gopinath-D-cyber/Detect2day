# BrainstormDF — Vercel static deployment

This package is configured as a **static website**. The browser files are in `public/`.
There is intentionally no `package.json`: Vercel was incorrectly trying to detect a Node
server entrypoint when that file was present.

## Deploy

1. Extract this ZIP.
2. Copy the contents of this folder into the ROOT of your GitHub repository.
3. Remove old root-level deployment files from the repository if present, especially
   `package.json`, `server.js`, `app.js`, and old Vercel configuration files. Do not remove
   the `public/js/app.js` frontend file.
4. Commit and push to GitHub.
5. In Vercel Project Settings → Build & Development Settings:
   - Framework Preset: Other
   - Build Command: leave empty / override disabled
   - Output Directory: `public`
   - Install Command: leave empty / default
6. Redeploy.

`vercel.json` sets the output directory to `public`.

## Included

Dashboard, case record management, phishing URL/file heuristic checker, incident timeline,
reports, and browser-side data storage.

## Data and safety notes

This static demo stores case records in each visitor's browser (`localStorage`); records
are not shared between users or devices and can be lost if browser storage is cleared.
Export records for backup. Shared permanent storage requires a hosted database and
authentication.

The phishing checker uses local heuristics. It is not antivirus software and cannot
guarantee that a link or file is safe.
