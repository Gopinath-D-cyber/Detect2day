# BrainstormDF — Vercel static deployment

This version explicitly tells Vercel to serve the project as static files using `@vercel/static`.
All website files are at the repository root; there is no Node server or package.json.

## Important: replace the GitHub repository contents

1. Extract this ZIP.
2. In your GitHub repository, remove the previous deployment files/folders, then upload the CONTENTS of this ZIP directly into the repository root.
3. Confirm `index.html` and `vercel.json` are visible at the top level of the GitHub repository (not inside an extra nested folder).
4. Make sure there is no old root `package.json` or `server.js` left in the repository.
5. Commit the changes and let Vercel redeploy.

If Vercel still runs `npm install` or searches for a Node entrypoint, open Vercel Project → Settings → General → Root Directory and set it to the folder that directly contains `index.html` and `vercel.json`. Also check that the connected GitHub commit contains those files at that exact level.

This is a static demo. Records are stored in each visitor's browser, not shared across devices/users. For shared persistent case storage, add a hosted database and authentication.

The phishing checker is heuristic only, not antivirus software, and cannot guarantee a file or link is safe.
