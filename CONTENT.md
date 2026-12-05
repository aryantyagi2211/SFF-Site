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

## 6. Level scenery and pixel art sprites
- Level definitions (HUD world label, banded sky colors, parallax layers, and prop counts) live in **`src/lib/levels.ts`**.
- To swap any generated inline SVG prop (`cloud`, `tree`, `bush`, `hill`, `coin`, `star`, etc.) with a custom pixel sprite, place **`public/art/<name>.png`**. `PixelProp.astro` uses it automatically with `image-rendering: pixelated`.
