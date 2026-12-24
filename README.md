# Quota2API

Quota2API — Turn web AI chat quotas into a self-hosted OpenAI-compatible API gateway (Chat2API).

Official website for **Quota2API** (formerly [Chat2API](https://github.com/margrop/Quota2API)), deployed via GitHub Pages.

- **Primary URL**: https://quota2api.margrop.net
- **Legacy Alias**: https://chat2api.margrop.net (301 redirects to `quota2api.margrop.net`)

## Structure

- `index.html` — Main semantic landing page (bilingual `zh-CN` / `en`, SEO & JSON-LD structured data retaining `Quota2API`, `Chat2API`, `Web Quota`, and `OpenAI-compatible API Gateway` keywords)
- `styles.css` — Dual-theme styling matching the app's native warm parchment light theme and obsidian dark theme
- `app.js` — Theme & language toggles, 16-provider interactive matrix, screenshot showcase, deployment tabs, API quickstart tabs, copy-to-clipboard, lightbox
- `assets/` — Official Quota2API icon set, social banner, 15 provider SVGs, and real v1.6.0 screenshots
- `CNAME` — Primary custom domain (`quota2api.margrop.net`)
- `.nojekyll` — Serve static assets directly on GitHub Pages

## Transition Note

The main repository (`margrop/Quota2API`) and `main` branch have completed the brand rename to **Quota2API** (`QUOTA2API_*` env vars, `ghcr.io/margrop/quota2api:latest`, `@margrop/quota2api`). Already-published `v1.6.0` installers (`Chat2API-1.6.0-*`), the live GHCR image (`ghcr.io/margrop/chat2api:latest`), and `v1.6.0` commands continue to use the existing identifiers until the next release is published.

## License

GPL-3.0 (matching the main [Chat2API / Quota2API](https://github.com/margrop/Quota2API) repository).
