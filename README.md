# Detect2night

Detect2night is a browser-based digital forensics workspace with case management, evidence handling, phishing URL/file inspection, timelines, reports, an always-available AI assistant panel, and browser-local investigation notes.

## Run locally
Open `index.html` in a modern browser. The project uses local JavaScript and CSS files; no build step is required.

## Folder structure
- `index.html` — application shell and views
- `styles.css` — responsive styling and motion effects
- `js/app.js` — application behavior
- `js/default-seed.js` — demo seed data
- `js/json-storage.js` — JSON persistence helpers
- `data/store.json` — sample datastore
- `vercel.json` — deployment configuration

Notes are auto-saved in the current browser using local storage. They remain on that device/browser and are not synced to other devices.

Phishing explanations describe the local heuristic checks; a SAFE result is not a guarantee of safety.
