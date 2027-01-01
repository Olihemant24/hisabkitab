# HisabKitab

Business edition starting point based on Olihemant24/offline-cashbook-pwa at 713766b. Use money in for sales and money out for purchases. Optional quick notes describe the entry. Use a separate origin for deployment. Local records are independent, and Google sync requires your own configuration.

An offline-first personal cashbook built as an installable Progressive Web App (PWA). It is designed for phone and desktop browsers, stores transactions on the current device first, and can sync them to a Google Sheet when online. The selected ISO 4217 currency is configurable, so the same project can be used in different countries.

## Features

- Record **Money Came In**, **Money Went Out**, and **Remarks** in the selected currency.
- Set a three-letter ISO 4217 currency code supported by the browser (for example NPR, USD, EUR, INR, JPY, or BHD). Amounts use the device's locale and the currency's standard decimal precision.
- Capture the original save date and time, including when the device is offline.
- Keep entries in the browser's IndexedDB storage and show separate income, expense, and balance totals.
- Retry pending uploads when connectivity returns, while the app is open and Google access is valid.
- Avoid duplicate rows on retry with an offline entry ID.
- Cache the app shell so it can open offline after the first online visit.
- A master password is **optional**. The app opens straight to your cashbook; turn a lock on from Settings → Security & Locking.
- Unlock with **Face ID / Touch ID / fingerprint** using your browser's passkey. The password itself is never stored on the device.
- Forgot your password? Erase this device's data, then reconnect your Google Sheet to bring back synced entries.

## Language and navigation in build 47

Choose English or नेपाली at the top of the app. This setting stays in the current browser. Book names, saved notes, Sheet headers and amounts remain intact. Type either २५०.५० or 250.50. The current book and unfinished entry stay in place when switching languages or opening Transactions. Quick notes opens the shortcuts.

Use the sliders at the top to open Settings. Account, backup, archive and lock controls are grouped there. The offline cache includes the translation file and Noto Sans Devanagari fonts (see fonts/OFL.txt). Google messages, some advanced dialogs and the privacy page are in English.

## Shop workflow

Use **New book → Customer credit (Udhar)** for one customer. Credit given increases the amount due. A payment reduces it. Record cash collected separately as money in in your shop book. For a partially paid sale, enter only the unpaid portion in Udhar. Each credit book can have its own Sheet with Credit given and Payment received columns. The period reset is unavailable for customer books so unpaid balances remain visible.

The balance covers the current period including the opening balance. The two flow totals default to today on this device. The **Today** button shows the entire active period. Search covers all entries in that period, including those beyond the first 40. Drafts stay separate while switching books in one session. Save before closing or refreshing.

## Trying build 47

Run `node --test tests/offline.cjs` for simulated checks. Serve this directory with `python3 -m http.server 8080 --bind 127.0.0.1` and open http://localhost:8080 on that computer. Use a separate HTTPS origin on a phone.

1. Start with an empty test book and a new test Sheet. Wait for the offline indicator. Go offline, save NPR 500 in and NPR 120 out, reopen offline and verify NPR 380.
2. Reconnect with the app unlocked. If prompted, sign in. Check for two entries only. Repeat sync and verify that each ID occurs once. Repeat with a separate Office book.
3. For migration, first finish syncing the old app. In an empty, unlinked book choose **Settings → Move from My Cashbook**. Pick a sample Sheet and verify its tab, count, opening and closing balances. Cancel if they differ. Confirmation creates a separate file in My Drive. Only the active tab is imported. Archived tabs stay in the copied spreadsheet. Unsynced and device-only entries are excluded.
4. Compare the new file and local balances with the original before switching. Keep the old app and Sheet. Only copy workplace data with permission. Direct linking allows edits to the selected Sheet, so use the copy option for migration.

Closed or locked apps do not upload. Sync retries when the app is open, unlocked, online and authorized. Use one device to enter transactions during the pilot.

## Google Sheets connection

Use **Create my cashbook Sheet** to create a new spreadsheet in My Drive with Google sign-in alone. The file and folder picker additionally requires a restricted Picker key, saved locally in Advanced settings.

The app uses Google Identity Services and Google Picker with the per-file `drive.file` permission. It asks to use only the spreadsheet selected in Picker, instead of requesting access to every spreadsheet. See Google's [Drive scopes guide](https://developers.google.com/workspace/drive/api/guides/api-specific-auth) and [Google Picker guide](https://developers.google.com/workspace/drive/picker/guides/web-picker?hl=en).

Before connecting, configure an HTTPS origin and a Google Cloud project with the Google Sheets API, Google Drive API and Google Picker API enabled. Create a web OAuth client, an API key restricted to the app's origin and Picker API, and note the project number. The app ships with shared default credentials, but you can replace them under **Settings → Google Cloud credentials (change your Google ID)**.

The starter settings use NPR to match the original cashbook, but the app can be set to another supported currency before the first entry. Change the currency under **Cashbook settings and Google Sheets sync**. After entries exist on a device, the app locks that device to the saved currency to protect its totals; use a separate browser profile or clear the local records only after syncing them to start a different cashbook in another currency.

New books use a response tab named `Entries` (the first personal book uses `Form responses 1`) and a dashboard tab named `Dashboard`. The response tab needs headers for Timestamp, Money Came In, Money Went Out, and Remarks. If the amount headers include a currency code such as `(USD)`, that code must match the app setting. Keep one currency per sheet so the totals remain meaningful. On first sync, after validating those headers, the app adds an `Offline Entry ID` header to the next empty column and appends cashbook rows there. It reads the starting balance from `Dashboard!B13` in the selected currency; if that cell is blank, the balance starts at zero. It does not set or change the starting balance.

Google access tokens are kept in the tab's session storage and are discarded when the tab closes. After closing the app, switching devices, or token expiry, connect Google again. If the app was closed when the network returned, queued entries sync when the app is opened and connected again.

## Install and host

Serve the files in this folder from an HTTPS website. A service worker cannot install from a `file://` path. Open the hosted app once while online so it can cache the app shell, then install it from Chrome or another supported browser.

### Publish as a GitHub Pages project

1. Create a public GitHub repository, such as `my-cashbook`.
2. Unzip the source package and upload the contents of `cashbook-pwa` to the repository root, then commit them to the `main` branch.
3. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.
4. Open the published address shown in the Pages settings once while online. Install it from the browser on each device.

GitHub Pages sites are public. This source package contains a public OAuth client ID and project number, but no transaction data, API key or client secret; keep your cashbook entries and any private keys out of the repository.

Each device has its own local database until it syncs. Clear site data only after all entries have synced, or pending entries on that device may be lost.

## Project files

- `index.html` — cashbook screen
- `app.js` — local storage, totals, Google authorization, and Sheets sync
- `sw.js` — offline app-shell cache
- `manifest.webmanifest` and `icon.svg` — install metadata and app icon
- `styles.css` — responsive phone and desktop layout
