# Detect2night

Static digital-forensics workspace. Open `index.html` locally or deploy the contents of this folder to Vercel.

## Recent fixes
- Floating AI assistant is visible on the landing page and every workspace view; it retains Chat Assistant and Quick Notes, including photo capture/upload.
- Selecting a case in Case Management opens a populated case dossier when case data exists. The dossier includes available evidence, findings and timeline entries, with a Print / Save as PDF action.
- Added a persistent spotlight brightness slider. Its setting is saved in the current browser.
- Case cards, dashboard panels and report surfaces use dark graphite/black sticky-note styling with angled metallic pins.

## Storage
Case data is stored through the local JSON storage module. Quick notes, note photos and lamp brightness are stored in the current browser's local storage. This is a client-side demo and does not synchronize across devices.
