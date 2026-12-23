# Changelog

## [Unreleased]

### Phase F — 2026-11-21

- QR guide `scan-qr-codes-safely` (en/gu/hi); full GU/HI blog translations; optional `relatedToolSlug2` on `BlogPostPage`.
- Legal `summary` blocks (en/gu/hi); GU/HI legal section translations; `LegalSummary` on `PublicPage`.
- Human sitemap at `/:lang/sitemap` (`SitemapPage`, `config/sitemap.js`, footer link).
- Contact copy-email deferred while `siteConfig.email` remains a `.example` placeholder.

### Phase G — 2026-11-21

- SEO: home title uses hero headline; expanded meta descriptions (en); `og:locale` + `og:locale:alternate`.
- JSON-LD: FAQ on home and category hubs; tool FAQ + richer Article schema; Organization omits placeholder email; publisher logo on Article.
- Tool SEO: category-specific how-to steps (en/gu/hi); tool↔guide links via `toolGuides.js`; home shows all four guides.
- `audit:seo` warns on localhost `VITE_SITE_URL`; `.env.example` production URL notes.

### Phase 0 — 2026-11-20

- Greenfield investigation: empty workspace, no git.
- Added planning documentation (overview, architecture, development, tools, i18n, SEO, deployment).
- README with project status and doc index.

### Phase 1 — 2026-11-20

- Vite + React 18 + Tailwind CSS 4 + React Router 7.
- i18next (en / gu / hi), light/dark theme, toast provider.
- Main layout, header, footer, mobile nav, breadcrumbs, SEO (`react-helmet-async`).
- Homepage with search, categories, popular tools, FAQ.
- Category templates, static page template, 25 lazy tool routes (placeholder UI).
- Tool registry in `config/tools.js`, reusable UI/tool components.
- Production build and ESLint passing.
- **Note:** `gu`/`hi` `tools.json` and `pages.json` are English placeholders until content pass (Phase 6).

### Phase 2 — 2026-11-20

- Six image tools: compressor, resizer, JPG↔PNG, cropper, rotator/flipper.
- Browser processing (`browser-image-compression`, Canvas, `react-easy-crop`, `file-saver`).
- Shared image hooks, validation (25 MB), drag-and-drop upload, before/after preview.
- `imageTools` i18n namespace (en / gu / hi).
- Per-tool lazy routes via `config/toolRoutes.js`.

### Phase 3 — 2026-11-20

- Ten PDF tools with `pdf-lib`, `pdfjs-dist`, and `jszip`.
- Merge, split, extract, rotate, reorder, watermark, page remove, PDF→JPG, JPG→PDF, honest compressor.
- PDF thumbnails (cap 100 pages), page ranges, encrypted PDF errors, 50 MB limit.
- `pdfTools` i18n namespace (en / gu / hi for UI; gu/hi copied from en where noted).

### Phase 4 — 2026-11-20

- QR generator (URL, text, email, tel, custom), scanner (file + camera), Wi‑Fi QR, vCard contact QR.
- `qrcode` + dynamic `html5-qrcode`; PNG/SVG download; copy decode result (no auto-open URLs).
- `qrTools` i18n (en / gu / hi).

### Phase 5 — 2026-11-20

- Word counter, character counter, case converter, remove extra spaces, text to PDF.
- Unicode-aware stats; Noto Latin/Gujarati/Devanagari fonts in `public/fonts/` for PDF embedding.
- `documentTools` i18n (en / gu / hi).

### Phase 6 — 2026-11-20

- Rich public pages via `pageContent` i18n namespace (legal, guides, category copy, FAQ).
- `PublicPage` replaces placeholder static template; category hubs show extended sections.
- Blog index + 3 guide articles (`/blog/:postSlug`); homepage links to real posts.
- Contact, report issue, and feature request forms use honest `mailto:` drafts (`forms` namespace).
- `forms`, `blog`, and `pageContent` registered for en / gu / hi (gu/hi FAQ + forms + partial legal).
- Removed Phase 6 placeholder notices.

### Phase 7 — 2026-11-20

- Build-time `sitemap.xml` + `robots.txt` with hreflang alternates (`scripts/generate-seo-files.mjs`).
- `npm run audit:seo` — route count and hreflang cluster checks.
- Optional `npm run build:prerender` (Puppeteer) for static HTML per localized URL on Cloudflare Pages.
- JSON-LD: `WebSite`/`Organization` (home), `WebApplication` + `BreadcrumbList` (tools), `FAQPage` (public FAQ), `Article` (blog).
- Open Graph image, Twitter meta, web manifest, Cloudflare `_redirects` SPA fallback.
- Helpers in `src/utils/seo/jsonLd.js`.

### Phase A (UX i18n) — 2026-11-21

- Updated `toolPage` FAQ/limitations (en/gu/hi) with accurate 25 MB image / 50 MB PDF / 100-page preview limits; removed outdated “once implemented” copy.
- Full Gujarati and Hindi translations for all 25 tools in `tools.json`.
- Translated `pages.json` intros (gu/hi), `pdfTools.json` (gu/hi), home FAQ/size notes, and refreshed `comingSoon` fallback strings.

### Phase E (accessibility) — 2026-11-21

- FAQ accordion: stable IDs, `aria-controls`/`aria-expanded`, panel regions; optional `allowMultiple` (default single-open unchanged).
- `RangeControl` for image quality and crop zoom with `aria-valuetext`; `a11y` namespace (en/gu/hi) for reorder and control labels.
- PDF file/page reorder buttons localized with position context; route focus manager on pathname change (scroll top + focus `h1`, POP preserves scroll).
- `text-muted` contrast utility, reduced-motion CSS, localized alert dismiss label.

### Phase D (progress, skeleton, errors, download toasts) — 2026-11-21

- `progress` i18n (en/gu/hi): localized processing labels and download-success toasts.
- `ProcessingStatus`, PDF reading banner, thumbnail page counts (`N / M`), optional `onProgress` in merge/split/thumbnail/render services.
- `ToolPageSkeleton` layout placeholders; `ImageToolError` alert semantics, scroll-into-view, and focus on new errors.
- `useDownloadToast` wired across image/PDF/QR/document download actions.

### Phase B (UX per-tool meta + upload) — 2026-11-21

- New `toolMeta` i18n namespace (en/gu/hi) for all 25 tools: supported formats, tips, limitations, and tool-specific FAQ (PDF encryption, compressor honesty, QR HTTPS/camera/untrusted links).
- `ToolLayout` + `getToolMeta` / `ToolMetaPanels` show per-tool content with shared `toolPage` FAQ fallback when a tool has no custom FAQ.
- Shared `FileDropzone` wired through `DragDropUploader`, `PdfUploader`, and `FileUploader` (drag-drop, browse, keyboard focus, accept/size copy). QR scanner keeps camera + dedicated image upload buttons.

### Phase 8 — 2026-11-20

- Vitest unit tests for document, PDF, QR, and image utilities (`src/**/*.test.js`).
- Playwright smoke suite (`e2e/smoke.spec.js`) — routing, i18n, sitemap, tool shells.
- `npm run verify` — lint, test, build, E2E.
- GitHub Actions CI (`.github/workflows/ci.yml`).
- `docs/TESTING.md`, `docs/RELEASE_CHECKLIST.md`, Cloudflare `_headers` security defaults.