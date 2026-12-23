# SmartToolsHub — SEO Guide

## Principles

- Unique titles and descriptions per route and language.
- Honest, useful on-page copy (no keyword stuffing).
- Technical SEO: sitemap, robots, canonical, hreflang, structured data where appropriate.

## Metadata (react-helmet-async)

Per route, set:

| Tag | Source |
|-----|--------|
| `<title>` | `site.name` + page title |
| `meta description` | Unique, 150–160 chars |
| `og:title`, `og:description`, `og:url`, `og:type` | |
| `twitter:card` | `summary_large_image` |
| `link rel="canonical"` | Absolute URL from `config/site.js` base |
| `hreflang` | en, gu, hi + x-default |

Base URL: `import.meta.env.VITE_SITE_URL` for production.

## Structured data

| Page type | Schema |
|-----------|--------|
| Home | `WebSite` + `SearchAction` (optional) |
| Tool | `WebApplication` or `SoftwareApplication` |
| FAQ sections | `FAQPage` JSON-LD |
| Breadcrumb | `BreadcrumbList` |

## Sitemap

- **Generated before each build** via `npm run prebuild` → `scripts/generate-seo-files.mjs`.
- Sources: `staticPages`, tool slugs (`tools.js`), blog post paths × **en / gu / hi**.
- Each `<url>` includes `xhtml:link` alternates for en, gu, hi, and x-default.
- Set `VITE_SITE_URL` (no trailing slash) in `.env` / Cloudflare env — used in `sitemap.xml`, `robots.txt`, and canonicals.
- Validated after build: `npm run audit:seo`.

## robots.txt

Generated alongside the sitemap with an **absolute** sitemap URL:

```
Sitemap: https://your-domain.example/sitemap.xml
```

## Prerendering strategy (recommended)

| Approach | Notes |
|----------|--------|
| `npm run build:prerender` | Puppeteer + `vite preview`; writes `dist/{lang}/{path}/index.html` |
| Route list | ~50 segments × 3 langs = **150 URLs** (see `scripts/lib/routes.mjs`) |

Goals:

- Crawlers see primary H1 and intro in HTML.
- Users still get SPA navigation after hydration.

Fallback: Cloudflare `_redirects` for client-side routing on refresh:

```
/*  /index.html  200
```

Prerendered paths should be served as real files first (plugin outputs per route).

## Internal linking

- Tool pages: related tools from same category.
- Category hubs link to all tools.
- Blog guides link to tools.
- Footer: legal + category links.

## Performance SEO

- Lazy load tool chunks.
- Compress assets; SVG favicon.
- LCP: hero text and layout without waiting for PDF.js.

## Content checklist (each tool)

1. Unique H1 and intro paragraph.
2. How to use (ordered list).
3. Supported formats.
4. Limitations.
5. Privacy (local processing).
6. FAQ (3–5 items).
7. Related tools.

## Audit (Phase 7)

- Screaming Frog or Lighthouse on prerendered build.
- Validate hreflang pairs.
- No duplicate titles across langs (titles include language or unique localized strings).