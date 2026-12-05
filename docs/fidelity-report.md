# Stitch Pixel Fidelity Report

Comparison of all 21 Stitch Pixel screens (`docs/stitch-reference/`) and the custom `404` page against the built site (`docs/site-screenshots/`) at `1440`, `1024`, `768`, and `390` px.

| Screen | Route | Matches | Notes |
| :--- | :--- | :--- | :--- |
| 01 Home - Pixel | `/` | Minor | Exact copy, banded sky, 9 clouds, 2 trees, 3 bushes, dark app mockup, and ground strip footer. Added interactive `LiveDemo` console and tightened HUD bar to stay on one row at 1440px. |
| 02 How it works - Pixel | `/how-it-works` | Yes | Cave backdrop, winding 7-step checkpoint cards, flow nodes, and `indexing-window` / `one-card` AppShots. |
| 03 Features - Pixel | `/features` | Yes | Sunset banded sky, 16 feature panels sitting on brick platform ledges. |
| 04 Who it is for - Pixel | `/who-its-for` | Yes | Desert sky, cacti/building props, persona cards, problems list, and Try asking chips. |
| 05 Why it is different - Pixel | `/why-different` | Yes | Ice peaks sky, 9 numbered points, and comparison table on an ice-block panel. |
| 06 Devices and requirements - Pixel | `/devices` | Yes | Tech fortress backdrop, interactive `PcCheckerIsland` with 3 mode levers and 3 gates, compatibility table, and Task Manager steps. |
| 07 Download and install - Pixel | `/download` | Yes | Castle gate backdrop, release metadata from `release.json`, PowerShell `Get-FileHash` copy box, and 6-step setup preview. |
| 08 Voice and commands guide - Pixel | `/voice-guide` | Yes | Arcade night sky, 3D keycaps (`Ctrl`, `Shift`, `Space`, `Left Alt`), `mic-overlay` AppShot, and command tables. |
| 09 Privacy and safety - Pixel | `/privacy` | Yes | Vault backdrop, shield icon blocks, and all 8 privacy promises. |
| 10 FAQ and help - Pixel | `/faq` | Yes | Bonus room starry backdrop, live search input, chest accordion with hash deep links, and `FAQPage` JSON-LD. |
| 11 Roadmap and known limits - Pixel | `/roadmap` | Yes | World map backdrop, `OPEN` paths for Coming next, and `LIMIT` roadblocks for Known limits. |
| 12 About and contact - Pixel | `/about` | Yes | Cozy house & mailbox props, bio panel, client-side validated `mailto:` contact form, and GitHub issue link. |
| 13 Download started - Pixel | `/download-started` | Yes | Level clear sky, confetti props, success toast, progress bar, and first 3 install steps. |
| 14 Quick start - Pixel | `/quick-start` | Yes | Tutorial field sky, 7 numbered signpost steps, and `tray-menu` AppShot. |
| 15 Results and search tips - Pixel | `/results-and-tips` | Yes | Scoreboard cliff sky, 3 result sign cards, tips list, and Good vs Weak search table. |
| 16 Speed and PC use - Pixel | `/speed` | Yes | Speed track sky, metric cards, and inline SVG pixel bar chart from `test-results.json`. |
| 17 Under the hood - Pixel | `/under-the-hood` | Yes | Machine room backdrop, Diagrams A & B, 3 pillars, models table, and built-with panel. |
| 18 Settings and options - Pixel | `/settings` | Yes | Control room backdrop, settings table with interactive pixel toggles, and settings file path notice. |
| 19 Our test results - Pixel | `/test-results` | Yes | Hall of fame night sky, high-score cards matching Home, and inline SVG pixel bar chart. |
| 20 What's new and updates - Pixel | `/whats-new` | Yes | Release board backdrop, version/date from `release.json`, and release notes card. |
| 21 Licenses and credits - Pixel | `/licenses` | Yes | Credits roll night sky, open-source/models table, and plain-words notice. |
| Custom 404 | `/404` | Yes | Warp Zone 404 night sky with cream pixel panel and Home/Download buttons. |

## Summary
- **Major differences:** 0
- **Minor differences:** 1 (`01-home` includes the requested interactive `LiveDemo` console and single-row desktop HUD bar; mobile `390` px layouts were adapted from the desktop Stitch screens using the Pixel design system rules since Stitch only contained desktop variants).
- **Fixed Level-Screen Backdrop:** All 21 routes + 404 now use `LevelBackdrop.astro` (`position: fixed; inset: 0; height: 100svh; height: 100lvh;`) driven by `src/levels.ts`, with brick frames (`28px` desktop / `12px` mobile), stepped bottom-corner ledges, margin-only floating platforms & collectible rings, and zero scroll parallax.
- **Full-page stitcher note:** Verified in a real Chromium browser via `scripts/check-backdrop.mjs` at `0%`, `50%`, and `100%` scroll. There are no dark rounded shapes or duplicated headings in the live site; any such artifacts in earlier full-page captures were caused by full-page screenshot stitching repeating fixed elements across viewport seams.
