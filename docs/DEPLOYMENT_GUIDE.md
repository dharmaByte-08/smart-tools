# SmartToolsHub — Deployment Guide (Cloudflare Pages)

## Prerequisites

- GitHub repository for this project (separate from unrelated `Report API` PHP files).
- Cloudflare account (free tier).

## Build settings (anticipated)

| Setting | Value |
|---------|--------|
| Framework preset | Vite |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | 20 |

## Environment variables

| Variable | Purpose |
|----------|---------|
| `VITE_SITE_URL` | Canonical origin (e.g. `https://smarttoolshub.example.com`) |
| `VITE_GA_ID` | Optional; only if analytics added with consent |

No secrets required for v1 (no backend).

## SPA routing

If any route is not prerendered, add `public/_redirects`:

```
/*  /index.html  200
```

Prefer full prerender for tool and marketing URLs to improve SEO.

## Custom domain

1. Add domain in Cloudflare Pages.
2. Update DNS per Cloudflare wizard.
3. Set `VITE_SITE_URL` to production URL and rebuild.

## Verification checklist

- [ ] All language homepages load.
- [ ] Deep link refresh on a tool page does not 404.
- [ ] `robots.txt` and `sitemap.xml` accessible.
- [ ] HTTPS enforced.
- [ ] QR camera works on production origin (secure context).

## CI (recommended later)

GitHub Actions (included in repo):

- `npm ci`
- `npm run lint`
- `npm run test`
- `npm run build` (with production `VITE_SITE_URL`)
- `npm run test:e2e` (Playwright smoke on built `dist/`)

Local equivalent: `npm run verify`.

Deploy via Cloudflare Pages Git integration.

## Repository hygiene

Initialize git **inside** `smart-tools/` only. Do not commit parent `Report API` PHP artifacts into this repo.

## Rollback

Use Cloudflare Pages deployment history → instant rollback to previous build.