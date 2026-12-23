# SmartToolsHub — Testing

## Commands

| Script | Purpose |
|--------|---------|
| `npm run test` | Vitest unit tests (processors and validators) |
| `npm run test:watch` | Vitest watch mode |
| `npm run test:e2e` | Playwright smoke tests (requires `dist/` — run `npm run build` first locally) |
| `npm run verify` | Lint + unit tests + production build + E2E (full release gate) |

## Unit tests (Vitest)

Located next to source: `src/**/*.test.js`.

Coverage focus:

- Document text stats, case, spacing, script detection
- PDF page range parsing and file validation
- QR / Wi‑Fi payload builders
- Image `formatBytes` helpers

Pure service modules under `features/*/services/` are the best candidates for additional tests.

## E2E smoke (Playwright)

`e2e/smoke.spec.js` checks:

- Home and localized routes render an `h1`
- Tool page (word counter) loads editor UI
- Privacy page shows browser-processing copy
- `sitemap.xml` is served and lists tool URLs with hreflang
- Tool deep link survives reload (SPA + static hosting)

Playwright does **not** upload real PDFs in CI (no binary fixtures yet). Extend with fixture files when needed.

## Local E2E workflow

```bash
npm run build
npm run test:e2e
```

The Playwright config starts `vite preview` on port 4173 unless `CI` is set.

## CI

GitHub Actions (`.github/workflows/ci.yml`) runs lint, unit tests, build with a production `VITE_SITE_URL`, then E2E smoke on Chromium.