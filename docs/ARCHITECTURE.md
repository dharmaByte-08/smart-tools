# SmartToolsHub — Architecture

## High-level design

```
┌─────────────────────────────────────────────────────────────┐
│  Browser (React SPA + optional prerendered HTML shells)      │
│  ┌──────────┐  ┌─────────────┐  ┌─────────────────────────┐ │
│  │ Router   │  │ i18n + Theme │  │ Tool UI (feature mods)  │ │
│  └────┬─────┘  └─────────────┘  └───────────┬─────────────┘ │
│       │                                     │               │
│       │         ┌──────────────────────────▼─────────────┐ │
│       │         │ services/* (pdf, image, qr, text)       │ │
│       │         │ Dynamic import + Web Workers (optional) │ │
│       │         └──────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                    Cloudflare Pages (static assets)
```

Processing stays **client-side** unless a future backend is explicitly added and documented in legal pages.

## Repository layout (target)

Feature-based structure under `src/`:

- `app/` — `App.jsx`, `router.jsx`, providers (Helmet, i18n, theme).
- `components/` — `common/`, `layout/`, `navigation/`, `seo/`, `tools/`.
- `features/{image,pdf,qr,document}-tools/` — tool pages, hooks, services.
- `pages/` — marketing, legal, blog, categories.
- `config/` — `site.js`, `tools.js`, `navigation.js`, `languages.js` (single source of truth for routes and SEO).
- `i18n/locales/{en,gu,hi}/` — JSON namespaces (`common`, `tools`, `legal`, `home`, …).
- `styles/` — Tailwind entry + small utilities.

Tool registry (`config/tools.js`) drives:

- Homepage and category grids.
- Router lazy imports.
- Sitemap generation script.
- Breadcrumbs and related-tool links.

## Routing strategy

### Language-prefixed URLs (recommended)

```
/:lang(en|gu|hi)/                    → Home
/:lang/tools/image-compressor        → Tool
/:lang/about-us                      → Static page
```

- Default redirect: `/` → `/en/` (or detect from `localStorage` / `Accept-Language` once, then persist).
- **React Router** nested routes: `/:lang/*` wrapper sets `i18n.changeLanguage(lang)` and `<html lang>`.

### Code splitting

Every tool route uses `React.lazy()` + `Suspense` with a shared `ToolPageSkeleton`.

Heavy libraries (`pdfjs-dist`, `pdf-lib`, `html5-qrcode`) load only inside the matching feature chunk.

## Provider stack

| Provider | Responsibility |
|----------|------------------|
| `HelmetProvider` | Per-route titles, meta, OG, hreflang |
| `I18nextProvider` | UI strings |
| `ThemeProvider` | Light/dark + `class` on `<html>` |
| `ToastProvider` | Global feedback |

## Tool implementation pattern

Each tool follows:

1. `tool.config.js` — id, slug, category, limits, MIME allowlist, SEO key prefix.
2. `ToolPage.jsx` — composes `ToolLayout` + feature UI.
3. `hooks/useToolProcessing.js` — state machine: idle → validating → processing → done/error.
4. `services/*Processor.js` — pure async functions (testable).
5. Shared UI: `FileUploader`, `DragDropUploader`, `ProcessingProgress`, `DownloadButton`.

### File workflow (standard)

Select → validate type/size → options → process → preview/summary → download → reset (revoke object URLs).

## Processing architecture by domain

### Images

- **Canvas API** for resize, crop, rotate, flip, format conversion.
- **browser-image-compression** for quality/size-targeted compression.
- Validate MIME and decode via `Image()` to catch corrupt files.

### PDF

- **pdf-lib** — merge, split, extract, reorder, rotate, watermark, remove pages, JPG→PDF, text→PDF (with embedded fonts).
- **pdfjs-dist** — thumbnails, PDF→JPG rendering, page previews.
- **JSZip** — optional multi-image download from PDF→JPG.

Compression: re-save and strip redundant objects where possible; **UI must explain** that many PDFs will not shrink meaningfully.

### QR

- **qrcode** — generate PNG/SVG/data URL.
- **html5-qrcode** — camera and file scan; never auto-navigate to decoded URLs.

### Text / Unicode PDF

- Embed **Noto Sans Gujarati** and **Noto Sans Devanagari** (TTF in `public/fonts` or bundled) via `pdf-lib` `embedFont`.
- Fallback: render text to canvas pages only if embedding fails (document limitation in UI).

## SEO rendering

Vite SPA alone is weak for crawlers. Planned approach:

1. **Build-time prerender** for all public routes × 3 languages using a Vite plugin (e.g. prerender list generated from `config/tools.js` + static pages).
2. **react-helmet-async** for runtime navigation consistency.
3. **`public/robots.txt`** and generated **`sitemap.xml`** (script in `scripts/generate-sitemap.js`).
4. Canonical + `hreflang` alternates per language URL.

Cloudflare Pages: `dist` output, SPA fallback `_redirects` rule `/* /index.html 200` only for non-prerendered paths if needed; prefer full prerender for tool URLs.

## Performance

- Lazy routes and dynamic `import()` for processors.
- Web Workers for heavy PDF page rasterization when main thread janks (Phase 3+).
- `URL.revokeObjectURL` on reset/unmount.
- Respect `prefers-reduced-motion`.

## Security & privacy

- File size caps per tool (configurable in `tools.js`).
- No upload to server in v1.
- QR scanner: copy-only for URLs; explicit “open link” if added later.
- Camera tracks stopped on unmount.

## Future extension points

- `components/ads/AdSlot.jsx` — placeholder regions.
- `features/premium/` — feature flags via env (no backend initially).

## Data flow (tool page)

```mermaid
flowchart LR
  User --> UI[ToolInterface]
  UI --> Hook[useToolProcessing]
  Hook --> Val[validation.js]
  Hook --> Svc[toolProcessor.js]
  Svc --> Browser[Canvas / pdf-lib / PDF.js]
  Hook --> UI
  UI --> DL[Download via FileSaver / anchor]
```