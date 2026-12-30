# Skewploy LLC & Vaulting Analytics Websites

Static, zero-dependency websites for **Skewploy LLC** and its flagship app **Vaulting Analytics**. Both sites make **zero external font, CDN, analytics, or ad requests** to match the offline-first privacy posture of the app.

## Repository Layout

| Path | Live Domain | Design Direction |
| :--- | :--- | :--- |
| `/` (repo root) | `https://skewploy.com` | **Precision Swiss Studio** (Light / Obsidian Dark) |
| `/vaulting-analytics-site/` | `https://vaultinganalytics.com` | **Aurora Telemetry & Athletic Editorial** (5 Interactive Themes) |

### Files Per Site
Each site is self-contained and deployed via **Cloudflare Workers Static Assets**:
- `index.html` — Main landing page with SEO, Open Graph, and Twitter Card metadata
- `privacy.html` — Standalone App Store / Google Play ready privacy policy (`/privacy.html`)
- `styles.css` — Responsive stylesheet (360px+ mobile friendly, no external fonts)
- `main.js` — Progressive-enhancement interactivity (theme switcher, mobile menu, copy email, Start-Mark Sync Lab)
- `robots.txt` & `sitemap.xml` — Search indexing metadata
- `assets/` — Local PNG logos and app icons

## Contact & Policies

- **Official Support Email:** `support@skewploy.com`
- **Privacy Policy URLs:**
  - `https://skewploy.com/privacy.html`
  - `https://vaultinganalytics.com/privacy.html`
- **No Early Access / Waitlist Forms:** Both sites stay 100% static with no third-party form endpoints or tracking cookies.

## Cloudflare Workers Static Assets Deployment

Both sites are deployed as **Cloudflare Workers Static Assets** projects connected to this repository:
- **`skewploy-site` → `https://skewploy.com`**: Serves the repository root static files (`index.html`, `privacy.html`, `styles.css`, `main.js`, `robots.txt`, `sitemap.xml`, `assets/`). Do **not** serve `vaulting-analytics-site/` or `README.md`.
- **`vaulting-analytics` → `https://vaultinganalytics.com`**: Serves the contents of `vaulting-analytics-site/` (`index.html`, `privacy.html`, `styles.css`, `main.js`, `robots.txt`, `sitemap.xml`, `assets/`).
