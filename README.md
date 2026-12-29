# Skewploy LLC & Vaulting Analytics Websites

Static, zero-dependency websites for **Skewploy LLC** and its flagship app **Vaulting Analytics**. Both sites make **zero external font, CDN, analytics, or ad requests** to match the offline-first privacy posture of the app.

## Repository Layout

| Path | Live Domain | Design Direction |
| :--- | :--- | :--- |
| `/` (repo root) | `https://skewploy.com` | **Option B — Precision Swiss Studio** (Light / Obsidian Dark) |
| `/vaulting-analytics-site/` | `https://vaultinganalytics.com` | **Option A — Trackside Telemetry & Athletic Editorial** |

### Files Per Site
Each site is self-contained and ready for manual Cloudflare Pages upload:
- `index.html` — Main landing page with SEO, Open Graph, and Twitter Card metadata
- `privacy.html` — Standalone App Store / Google Play ready privacy policy (`/privacy.html`)
- `styles.css` — Responsive stylesheet (360px+ mobile friendly, no external fonts)
- `main.js` — Progressive-enhancement interactivity (theme toggle, mobile menu, copy email, Start-Mark Sync Lab)
- `robots.txt` & `sitemap.xml` — Search indexing metadata
- `assets/` — Local PNG logos and app icons

## Contact & Policies

- **Official Support Email:** `support@skewploy.com`
- **Privacy Policy URLs:**
  - `https://skewploy.com/privacy.html`
  - `https://vaultinganalytics.com/privacy.html`
- **No Early Access / Waitlist Forms:** Both sites stay 100% static with no third-party form endpoints or tracking cookies.

## Manual Cloudflare Pages Deployment

- **`skewploy.com`**: Upload the contents of the repository root (`index.html`, `privacy.html`, `styles.css`, `main.js`, `robots.txt`, `sitemap.xml`, `assets/`). Do **not** include `vaulting-analytics-site/` or `README.md`.
- **`vaultinganalytics.com`**: Upload the contents of `vaulting-analytics-site/` (`index.html`, `privacy.html`, `styles.css`, `main.js`, `robots.txt`, `sitemap.xml`, `assets/`).
