# SmartToolsHub — Release checklist

Use before tagging a release or connecting a custom domain on Cloudflare Pages.

## Build & automation

- [ ] `npm run verify` passes locally (lint, unit tests, build, E2E)
- [ ] `VITE_SITE_URL` set to production origin (no trailing slash)
- [ ] `siteConfig.email` updated from placeholder
- [ ] Optional (recommended for SEO): `npm run build:prerender` for crawler-static HTML on production deploy

## Cloudflare Pages

- [ ] Repository connected; build command `npm run build`; output `dist`
- [ ] Node 20
- [ ] Environment variable `VITE_SITE_URL=https://your-domain`
- [ ] Custom domain + HTTPS active
- [ ] Deep link test: open `/en/pdf-merge`, refresh — no 404
- [ ] `/robots.txt` and `/sitemap.xml` reachable with correct absolute sitemap URL

## Product

- [ ] All **25** tool routes open in en / gu / hi
- [ ] All **20** public pages show full content (no phase placeholders)
- [ ] Contact / report / feature forms explain mailto behavior
- [ ] QR scanner tested on HTTPS production origin (camera permission)

## Legal & privacy

- [ ] Privacy, terms, cookie, and disclaimer reviewed for your jurisdiction
- [ ] Support email matches live mailbox

## Post-launch

- [ ] Search Console: submit sitemap
- [ ] Lighthouse spot-check on home + one tool + one legal page
- [ ] Monitor issue reports via support inbox