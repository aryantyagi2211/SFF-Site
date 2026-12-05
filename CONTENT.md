# Updating Content, Numbers, Screenshots, and Level Scenery

## 1. Release facts (version, size, SHA-256, download URL)
Edit **`src/data/release.json`** only. Every page that shows release metadata (`/`, `/download`, `/download-started`, `/whats-new`) reads from this single file.

## 2. Test results and speed numbers
Edit **`src/data/test-results.json`** only. Both Home (`/`) and Our test results (`/test-results`) and Speed (`/speed`) read their numbers and SVG chart bars from this file.

## 3. Page copy and FAQ
- All page copy lives in **`src/content/<page>.json`**.
- To add or edit FAQ items, edit **`src/content/faq.json`**. Each item needs a unique `id` (used for `#id` deep links), `question`, and `answer`.

## 4. Site-wide placeholders
Edit **`src/site.config.ts`** (or set `PUBLIC_*` environment variables) for `CONTACT_EMAIL`, `GITHUB_URL`, `SETTINGS_FILE_PATH`, `DEMO_VIDEO`, and `PRICE_NOTE`.

## 5. Real app screenshots
Drop `.webp` images into **`public/shots/`** using these exact slot names:
- `search-bar.webp`
- `three-cards.webp`
- `one-card.webp`
- `mic-overlay.webp`
- `tray-menu.webp`
- `indexing-window.webp`
- `setup-window.webp`

`AppShot.astro` automatically displays `/shots/<id>.webp` when present and falls back to the dark pixel mockup otherwise.

## 6. Fixed Level Screens (`src/levels.ts`)
- Every page's fixed backdrop is configured in **`src/levels.ts`** (`LEVELS[id]`).
- Each level defines:
  - `worldLabel`: HUD world badge text (e.g. `WORLD 1-1 SUNNY HILLS`).
  - `skyBands`: Flat horizontal color bands (hard edges, top to bottom). The first band is also used as the page `background-color`.
  - `frameSides`: Which viewport edges have the brick frame (`'left' | 'right' | 'top' | 'bottom'`).
  - `brickStyle`, `brickFill`, `brickMortar`, `brickHighlight`: Tile style and colors for the frame and platforms.
  - `platforms`: Floating brick platforms (`bricks`: 3–6, `side`: `'left' | 'right'`, `marginRatio`: `0..1` inside the free side margin, `topPct`: viewport height %).
  - `rings`: Collectible rings (`kind`: `'ring' | 'coin' | 'gear-ring' | 'star-ring'`) positioned in the free side margins.
  - `extras`: Clouds, stars, snow, torches, gears, and corner silhouettes.
- `LevelBackdrop.astro` renders all art as crisp inline SVGs (`shape-rendering="crispEdges"`). To swap any asset with a PNG sprite, place it in `public/art/<name>.png`.
- After editing `src/levels.ts`, run `npm run test` to verify layout uniqueness, exact counts, and side-margin bounds at `1440` px and `1920` px.
