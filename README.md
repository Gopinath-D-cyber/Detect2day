# Brainstormdf — Hackathon Build

A responsive digital-forensics demonstration workspace featuring a dashboard, case record management, evidence intake and integrity records, phishing URL/file heuristics, incident timeline, reports, and a small dashboard assistant.

## Run locally

Requirements: Node.js 18 or newer.

```bash
npm start
```

Open `http://localhost:3000`.

## Deploy as a website

This project is a Node.js app because case data is persisted through `/api/store`.

- **Render:** Create a new Web Service, connect this folder/repository, use Build Command `npm install` (no external dependencies are required) and Start Command `npm start`.
- **Railway / Fly.io / a Node host:** Deploy the project folder and run `npm start`.
- The server listens on `process.env.PORT` and writes records to `data/store.json`.

For static hosting only, the UI can load its seed/local browser data, but server-side JSON persistence will not be available. Use a Node host for the full experience.

## Main navigation

Click **Menu** in the workspace header to open Dashboard, Case Record Management, Phishing Detector, Incident Timeline, and Forensic Reports.

## Phishing detector scope

The detector performs local heuristic inspection of URL structure, hostnames, file names, file signatures, and a limited file-content sample. It does **not** execute uploaded files or visit submitted URLs. It is a triage aid, not an antivirus engine, reputation service, sandbox, or guarantee of safety. A SAFE result means no configured warning pattern was found; it does not prove an item is safe. Keep suspicious files isolated and use trusted endpoint security / sandbox services for authoritative analysis.

## Data

- `data/store.json` is the server-side JSON store.
- The browser also keeps a local fallback copy.
- Use the app's export/import controls to back up or move demo records.
- The included sample records are demonstration data; replace them before a real deployment.

## Security note before public launch

This is a hackathon prototype. Before using real case material, add authentication, role-based authorization, audit logging, secure file handling, encrypted storage/backups, rate limiting, and deployment secrets management. Do not expose sensitive evidence or personal data on a public demo instance.
