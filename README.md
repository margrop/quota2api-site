# Quota2API

Quota2API — Turn web AI chat quotas into a self-hosted OpenAI-compatible API gateway (Chat2API).

Official website for **Quota2API** (formerly [Chat2API](https://github.com/margrop/Chat2API)), deployed via GitHub Pages.

- **Primary URL**: https://quota2api.margrop.net
- **Legacy Alias**: https://chat2api.margrop.net (301 redirects to `quota2api.margrop.net`)

## Structure

- `index.html` — Main semantic landing page (bilingual `zh-CN` / `en`, SEO & JSON-LD structured data retaining `Quota2API`, `Chat2API`, `Web Quota`, and `OpenAI-compatible API Gateway` keywords)
- `styles.css` — Dual-theme styling matching the app's native warm parchment light theme and obsidian dark theme
- `app.js` — Theme & language toggles, 16-provider interactive matrix, screenshot showcase, deployment tabs, API quickstart tabs, copy-to-clipboard, lightbox
- `assets/` — App icon, 15 provider SVGs, and real v1.6.0 screenshots
- `CNAME` — Primary custom domain (`quota2api.margrop.net`)
- `.nojekyll` — Serve static assets directly on GitHub Pages

## Transition Note

During the brand transition from **Chat2API** to **Quota2API**, published `v1.6.0` installers, the GHCR image (`ghcr.io/margrop/chat2api:latest`), environment variables (`CHAT2API_*`), and the npm CLI (`@margrop/chat2api`) continue to use the existing `Chat2API` identifiers so all links and commands work out of the box.

## License

GPL-3.0 (matching the main [Chat2API / Quota2API](https://github.com/margrop/Chat2API) repository).
