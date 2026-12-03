# Bhadela fund (App1)

Records deposits, withdrawals, fees, interest and transfers across the Main, 7 day notice and 30 day notice accounts, splits interest between depositors, and exports everything to Excel. All data stays on the phone.

## Files

- `index.html`: the app
- `manifest.json`, `sw.js`: let the app install on the home screen and work offline
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`: app icons
- `lib/chart.umd.min.js` (Chart.js 4.4.1) and `lib/exceljs.min.js` (ExcelJS 4.4.0): charts and Excel files, included so nothing loads from other websites

## Put it on GitHub Pages

1. On github.com, create a new repository, for example `bhadela-fund`. Public is fine: only the app's code goes here, never your financial data.
2. Click **Add file → Upload files** and upload everything in this folder, keeping the `lib` folder.
3. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, select `main` and `/ (root)`, and save.
4. After a minute or two, the app is live at `https://YOUR-USERNAME.github.io/bhadela-fund/`.

## Install on the S26+

1. Open the link in Chrome.
2. Tap the menu (three dots) → **Add to home screen** → **Install**.
3. Open Bhadela fund from the home screen. It works offline from then on.

## Updating the app later

Upload the changed files to the same repository, and change `VERSION` in `sw.js` (for example from `bhadela-fund-v2` to `bhadela-fund-v3`). The phone picks up the new version the next time the app is opened with internet. Your entries are kept.

## Keeping your data safe

Entries are stored in Chrome on the phone. Clearing Chrome's browsing data or uninstalling Chrome can erase them, so use **Settings → Export to Excel** regularly. **Restore from an Excel backup** loads an exported file back in, for example on a new phone.
