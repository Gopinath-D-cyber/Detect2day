# Detect2day

Static digital-forensics dashboard with case management, evidence tracking, phishing checks, timeline, and case reports.

## Folder structure

```text
Detect2day/
├── data/
│   └── store.json
├── js/
│   ├── app.js
│   ├── default-seed.js
│   └── json-storage.js
├── index.html
├── README.md
├── styles.css
└── vercel.json
```

## Run locally

Open `index.html` in a modern browser, or serve this folder with any static web server. The app uses browser local storage as its local persistence fallback.

## Deploy

Upload the CONTENTS of this folder to the repository root so `index.html` and `vercel.json` are at the top level. Configure the hosting project root to this folder if needed.

## Case details and reports

Open **Case Management**, then click any case card to open its full details popup. The popup includes the case overview, evidence register, threat findings, and investigation timeline. Use **Print / Save Report** to print or save the report as PDF from the browser.

## Notes

This is a static demo. Browser-local records are not shared between devices or users. Phishing checks are heuristic and are not a replacement for antivirus or a dedicated security review.

## Background and mobile layout
The workspace uses a subtle animated network-grid background. Motion is disabled when the device requests reduced motion. Case detail dialogs open only for an existing case record; clicking empty space or an unavailable record does not open a blank popup. Dialogs and report tables adapt to narrow mobile screens, with horizontal scrolling for wide evidence tables.
