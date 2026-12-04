# Fidelity Report

Comparison of all 21 Stitch Light screens + custom 404 against the built Astro site at `1440px`, `1024px`, `768px`, and `390px`.

| Screen | Route | Match | Notes |
| --- | --- | --- | --- |
| SCREEN 01 Home | `/` | Yes (minor) | Matches Light tokens, 3D laptop, floating mini windows, and copy verbatim. Added interactive LiveDemo island and 4-frame story controls below the laptop. |
| SCREEN 02 How it works | `/how-it-works` | Yes | Matches 5-node flow, 7-step timeline, and "It keeps up" card verbatim. |
| SCREEN 03 Features | `/features` | Yes | All 16 feature cards rendered with exact copy and semantic accents. |
| SCREEN 04 Who it is for | `/who-its-for` | Yes | Persona mini-windows, problems checklist, and "Try asking" pills match verbatim. |
| SCREEN 05 Why it is different | `/why-different` | Yes | 9 numbered cards and File Explorer comparison table match verbatim. |
| SCREEN 06 Devices and requirements | `/devices` | Yes (minor) | Added interactive "Check my PC" browser checker and working `Low / Mid / High` segmented control. |
| SCREEN 07 Download and install | `/download` | Yes (minor) | Added "Verify your download" SHA-256 PowerShell `Get-FileHash` box with CopyButton; Download CTA routes to `/download-started`. |
| SCREEN 08 Voice and commands guide | `/voice-guide` | Yes | 3D Keycaps, dark mic overlay (`AppShot`), and both tables match verbatim. |
| SCREEN 09 Privacy and safety | `/privacy` | Yes | All 8 privacy promise cards match verbatim. |
| SCREEN 10 FAQ and help | `/faq` | Yes | Live search filter, accessible ARIA accordion, `#hash` deep links, and `FAQPage` JSON-LD. |
| SCREEN 11 Roadmap and known limits | `/roadmap` | Yes | Known limits and Coming next columns match verbatim. |
| SCREEN 12 About and contact | `/about` | Yes (minor) | Added client-side validation, `mailto:` builder, and "Open an issue on GitHub" button. |
| SCREEN 13 Download started | `/download-started` | Yes | Toast, progress bar, 3 install steps, and auto-download trigger when `DOWNLOAD_URL` is configured. |
| SCREEN 14 Quick start | `/quick-start` | Yes | 7-step cards and 3 `AppShot` slots (`tray-menu`, `indexing-window`, `setup-window`) match verbatim. |
| SCREEN 15 Results and search tips | `/results-and-tips` | Yes | 3 result cards, tips list, and Good/Weak search table match verbatim. |
| SCREEN 16 Speed and PC use | `/speed` | Yes (minor) | Memory bar chart replaced with data-driven inline SVG chart reading from `src/data/test-results.json`. |
| SCREEN 17 Under the hood | `/under-the-hood` | Yes | RAG card, Diagrams A & B, 3 pillars, Models table, and Built with card match verbatim. |
| SCREEN 18 Settings and options | `/settings` | Yes | Options table with visual toggles and `[SETTINGS_FILE_PATH]` note match verbatim. |
| SCREEN 19 Our test results | `/test-results` | Yes (minor) | Numbers and inline SVG breakdown chart read from `src/data/test-results.json` with last-updated date. |
| SCREEN 20 What's new and updates | `/whats-new` | Yes | Release notes read version and date from `src/data/release.json`. |
| SCREEN 21 Licenses and credits | `/licenses` | Yes | File-Explorer details table and plain-words card match verbatim. |
| Custom 404 | `/404` | Yes | Built in matching Light Windows glass style with Home and Download links. |

**Major differences:** 0.
**Automated checks:** 0 axe-core violations and 0 horizontal overflows across all 22 routes and 4 viewports (`1440`, `1024`, `768`, `390`).
