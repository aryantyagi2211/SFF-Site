# TODO Before Launch

## 1. Open Placeholders (`src/site.config.ts` & `src/data/release.json`)
Every placeholder below shows a visible `TODO` badge in `npm run dev`:
- `DOWNLOAD_URL`: Public Cloudflare R2 URL for `SmartFileFinder-Setup.exe`
- `VERSION`: App release version (e.g., `0.1.0`)
- `INSTALLER_SIZE`: Exact installer size (e.g., `2.0 GB`)
- `SHA256`: Output of `Get-FileHash .\SmartFileFinder-Setup.exe -Algorithm SHA256`
- `CONTACT_EMAIL`: Real support/contact email address
- `GITHUB_URL`: Real GitHub repository / issues URL
- `SETTINGS_FILE_PATH`: Exact Windows path to the settings JSON file (e.g., `%APPDATA%\SmartFileFinder\settings.json`)
- `DEMO_VIDEO`: Link or embed for the 60-second Windows 11 walkthrough video
- `PRICE_NOTE`: Pricing note (e.g., `Free during beta` or `Free and open source`)

## 2. Real App Screenshots Needed (`public/shots/`)
Replace the dark Stitch mockups with real Windows 11 screenshots (recommended `800x500` `.webp`):
- `public/shots/search-bar.webp`
- `public/shots/three-cards.webp`
- `public/shots/one-card.webp`
- `public/shots/mic-overlay.webp`
- `public/shots/tray-menu.webp`
- `public/shots/indexing-window.webp`
- `public/shots/setup-window.webp`

## 3. Desktop App License Decision
- `src/content/licenses.json` currently lists **PyQt6** as `GPL v3 or commercial`.
- Confirm the final license of the distributed desktop app before launch so `/licenses` matches what is actually shipped.

## 4. Refresh Test Results
- Re-run the Smart File Finder golden test set and update `src/data/test-results.json` (and its `lastUpdated` date).
