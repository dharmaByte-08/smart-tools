# SmartToolsHub

**Tagline:** All Your Document & Image Tools in One Place.

Free, browser-based utilities for images, PDFs, QR codes, and text — with English, Gujarati, and Hindi support.

## Status

**Release-ready (Phases 0–8).** Vitest unit tests, Playwright smoke tests, GitHub Actions CI, and release checklist. Deploy to Cloudflare Pages per `docs/DEPLOYMENT_GUIDE.md`.

## Planned stack

- React 18 + Vite + JavaScript (ES6+)
- Tailwind CSS, React Router, i18next
- Client-side processing (Canvas, pdf-lib, PDF.js, qrcode, etc.)
- Hosting: Cloudflare Pages

## Commands

```bash
npm install
npm run dev      # http://localhost:5173 → redirects to /en
npm run build
npm run build:prerender   # optional: static HTML for all localized routes
npm run audit:seo
npm run test              # unit tests
npm run test:e2e          # Playwright (build first)
npm run verify            # full release gate
npm run preview
npm run lint
```

Set `VITE_SITE_URL` in `.env` before production builds (see `.env.example`).

## Documentation

| Document | Purpose |
|----------|---------|
| [PROJECT_OVERVIEW.md](docs/PROJECT_OVERVIEW.md) | Goals, audience, tools, pages, roadmap |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | Structure, routing, processing, data flow |
| [DEVELOPMENT_GUIDE.md](docs/DEVELOPMENT_GUIDE.md) | Conventions and patterns |
| [TOOL_DOCUMENTATION.md](docs/TOOL_DOCUMENTATION.md) | Per-tool specs (planning) |
| [I18N_GUIDE.md](docs/I18N_GUIDE.md) | Languages and URLs |
| [SEO_GUIDE.md](docs/SEO_GUIDE.md) | Metadata and prerendering |
| [TESTING.md](docs/TESTING.md) | Unit and E2E tests |
| [RELEASE_CHECKLIST.md](docs/RELEASE_CHECKLIST.md) | Pre-launch checklist |
| [DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md) | Cloudflare Pages |

## License

To be decided by project owner.