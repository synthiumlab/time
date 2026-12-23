School Time Table — GitHub Bundle
Upload all files in this zip to the root of your GitHub repository (keep your existing icon PNG/JPEG files in the same folder).
Included files
`index.html` — Updated app with shared sync (`timetable.json` + optional live Cloud Sync URL), plus Export/Import JSON in the Admin panel.
`sw.js` — Bumped cache version to `v17` and configured `timetable.json` to always load network-first (with offline fallback).
`manifest.webmanifest` — Web app manifest.
`timetable.json` — Shared timetable data file fetched by Android APK, Windows app, and web browsers.
Two ways to sync edits everywhere
GitHub-only (no extra account):
Open Admin Edit Periods, make your changes, click Save & Sync, then click Export JSON to download `timetable.json`.
Upload/replace `timetable.json` in your GitHub repo.
Every Android APK, Windows app, and browser will pull the new timetable automatically (on load, every 60s when idle, or when tapping Refresh).
Instant live cloud sync (Firebase / Supabase / Cloudflare Worker):
Open Admin Edit Periods -> Cloud Sync Settings.
Paste your Read URL, Write URL (optional), and API Key/Bearer Token (optional), then click Save Settings.
Every Save & Sync pushes directly to the cloud endpoint and syncs across all devices.
