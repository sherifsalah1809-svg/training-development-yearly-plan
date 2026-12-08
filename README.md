# Training & Development Yearly Plan

A personal Training & Development yearly planner, built by Claude as a Claude artifact for Sherif Salah.

**Live version (with Google Sheets sync):** https://claude.ai/artifact/66d87d36-ed57-4a0b-b131-cdba3d8b40c0

## What it does
- Timeline view — a 12-month board where each training item sits in its planned month(s), color-coded by status
- List view — a sortable, filterable table of the same items
- Progress dashboard — completion %, counts by status, hours logged, and total fees (SAR)
- Add/Edit — title, category, provider, start/end dates, status, priority, hours, fees, link, notes
- Export CSV

## About this copy
This `index.html` is a static export of the Claude artifact. Two features depend on capabilities only available inside the Claude artifact runtime, and fall back gracefully elsewhere:
- **Google Sheets sync** — uses Claude's `mcp` capability to read/write a connected Google Sheet. Outside that runtime, the app falls back to local-browser storage only.
- **CSV export** — uses Claude's `downloads` capability to save a file. Outside that runtime, it falls back to copying the CSV to your clipboard.

Author: Sherif Salah
