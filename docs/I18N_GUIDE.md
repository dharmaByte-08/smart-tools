# SmartToolsHub — Internationalization Guide

## Languages

| Code | Language | Default |
|------|----------|---------|
| `en` | English | Yes |
| `gu` | Gujarati | |
| `hi` | Hindi | |

## Libraries

- `i18next`
- `react-i18next`
- `i18next-browser-languagedetector` (optional; secondary to URL + localStorage)

## URL strategy

**Primary:** language as first path segment.

```
/en/image-compressor
/gu/image-compressor
/hi/image-compressor
```

- Switching language in header navigates to the same logical route under the new `/:lang/` prefix.
- `localStorage` key: `smarttoolshub_lang` synced with URL.

## File structure

```
src/i18n/
  index.js
  locales/
    en/
      common.json
      navigation.json
      home.json
      tools.json
      legal.json
      errors.json
    gu/
      ...
    hi/
      ...
```

Namespaces reduce merge conflicts and lazy-load legal copy on demand.

## Usage

```jsx
import { useTranslation } from 'react-i18next';

const { t } = useTranslation('tools');
<h1>{t('imageCompressor.title')}</h1>
```

## Fonts

Load in `globals.css` or via `@fontsource`:

- Latin: system stack + Inter or similar.
- Gujarati: Noto Sans Gujarati.
- Hindi (Devanagari): Noto Sans Devanagari.

Set `font-family` on `html` or body with fallbacks so UI renders correctly when `lang="gu"` or `lang="hi"`.

## SEO

For each page, `SEOHead` emits:

- `link rel="alternate" hreflang="en" href="..."` (and gu, hi)
- `x-default` → English URL
- Canonical = current language URL

## Content rules

- Professional human-quality Gujarati and Hindi (not placeholder lorem).
- Legal pages: full translations in Phase 6; structure keys in Phase 1.

## Adding a language

1. Add code to `config/languages.js`.
2. Duplicate locale folder.
3. Update router `/:lang` param regex.
4. Regenerate sitemap and prerender route list.
5. QA fonts and PDF embedding if that script uses the language.

## Tool-specific content

Long-form SEO sections (how-to, FAQ) live in JSON or MD per locale under `content/{lang}/tools/` if JSON becomes unwieldy — decision in Phase 7.