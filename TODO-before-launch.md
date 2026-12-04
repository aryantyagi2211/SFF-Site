# TODO Before Launch

## 1. Open placeholders (`src/site.config.ts` & `src/data/release.json`)
All placeholders render a visible `TODO` badge in `npm run dev`:
- `[DOWNLOAD_URL]` — Public Cloudflare R2 URL for `SmartFileFinder-Setup.exe`
- `[VERSION]` — Current release version (e.g. `0.1.0`)
- `[INSTALLER_SIZE]` — Exact installer size (e.g. `2.0 GB`)
- `[SHA256]` — Output of `Get-FileHash SmartFileFinder-Setup.exe -Algorithm SHA256`
- `[CONTACT_EMAIL]` — Real support/feedback email address
- `[GITHUB_URL]` — Real GitHub repository URL for Smart File Finder
- `[SETTINGS_FILE_PATH]` — Real Windows path to the app settings file (e.g. `%APPDATA%\SmartFileFinder\settings.json`)
- `[DEMO_VIDEO]` — Self-hosted or local 60-second walkthrough video asset/embed
- `[PRICE_NOTE]` — Final pricing / free beta note shown under the Download button

## 2. Real app screenshots needed (`public/shots/*.webp`)
Recommended size: `800×500` px (or `1200×750` px for wide slots), `.webp` format:
- `public/shots/search-bar.webp`
- `public/shots/three-cards.webp`
- `public/shots/one-card.webp`
- `public/shots/mic-overlay.webp`
- `public/shots/tray-menu.webp`
- `public/shots/indexing-window.webp`
- `public/shots/setup-window.webp`

## 3. Desktop app license decision
- **PyQt6** is licensed under **GPL v3 or commercial**.
- Decide whether Smart File Finder will ship under **GPL v3** (open source) or a **PyQt6 commercial license**, and update `/licenses` (`src/content/licenses.json`) so the website matches what you actually ship.

## 4. Refresh test results
- Re-run Smart File Finder's golden test set on the final release build and update `src/data/test-results.json` with the verified counts and `lastUpdated` date.
