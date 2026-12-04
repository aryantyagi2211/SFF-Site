# Updating Content & Data

All copy and facts are separated from layout components so updates are safe and single-source.

## 1. Updating version, installer size, SHA-256, and download URL
Edit **`src/data/release.json`**:
- `version`: e.g. `"0.1.0"`
- `releaseDate`: `"YYYY-MM-DD"`
- `installerSize`: e.g. `"2.0 GB"`
- `installerFileName`: e.g. `"SmartFileFinder-Setup.exe"`
- `sha256`: output from `Get-FileHash ... -Algorithm SHA256`
- `downloadUrl`: your Cloudflare R2 public URL

Every page that displays release facts (`/download`, `/download-started`, `/whats-new`, footer) reads from `src/data/release.json` via `src/site.config.ts` and `src/lib/release.ts`.

## 2. Updating test results & speed numbers
Edit **`src/data/test-results.json`**:
- Update `lastUpdated`, `totalSearches`, `testFolderSize`, `firstMatchCount`, `topThreeCount`, `homeStatNumerator`, `homeStatDenominator`, `metrics`, and `speed.memoryUsage`.
- Both the **Home** stat callout and the **Our test results** page (plus **Speed and PC use** chart) read from this single file.

## 3. Updating page copy and FAQ
Edit the JSON files in **`src/content/`**:
- FAQ questions & answers live in `src/content/faq.json`. Each item has a unique `id` (used for `#hash` deep links), `icon`, `question`, and `answer`.
- Other pages have matching files (`src/content/home.json`, `src/content/features.json`, etc.).

## 4. Adding real app screenshots
Save `.webp` files into **`public/shots/`** using these exact slot names:
- `search-bar.webp`
- `three-cards.webp`
- `one-card.webp`
- `mic-overlay.webp`
- `tray-menu.webp`
- `indexing-window.webp`
- `setup-window.webp`

The `AppShot` component (`src/components/ui/AppShot.astro`) automatically displays `/shots/<id>.webp` when the file exists and falls back to the dark mockup when it does not.
