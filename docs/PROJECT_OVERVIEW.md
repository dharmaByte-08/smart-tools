# SmartToolsHub — Project Overview

## Vision

SmartToolsHub is a production-quality, multilingual online utility platform. Files are processed in the browser wherever practical, with clear privacy messaging and no mandatory signup for core tools.

## Goals

1. Ship **25 working tools** and **20 public pages** with consistent UX and SEO.
2. Support **English (en)**, **Gujarati (gu)**, and **Hindi (hi)**.
3. Deploy on **Cloudflare Pages** within free-tier limits.
4. Stay maintainable: feature folders, shared components, centralized tool registry.
5. Prepare (not implement) **AdSense** placements and future premium tiers.

## Target audience

Students, job seekers, professionals, business owners, families, seniors, and general web users who need quick document/image tasks without installing software.

## Tool inventory (25)

| Category | Count | Tools |
|----------|-------|--------|
| Image | 6 | Compressor, Resizer, JPG→PNG, PNG→JPG, Cropper, Rotator/Flipper |
| PDF | 10 | Merge, Split, PDF→JPG, JPG→PDF, Compress, Rotate, Extract, Organizer, Watermark, Page Remover |
| QR | 4 | Generator, Scanner, Wi‑Fi QR, Contact (vCard) |
| Document/Text | 5 | Word Counter, Character Counter, Case Converter, Remove Extra Spaces, Text→PDF |

## Public pages (20)

Home, About, Contact, Privacy, Terms, Disclaimer, Cookie Policy, FAQ, All Tools, Image/PDF/QR/Document category hubs, How to Use, Blog, How It Works, Security & Privacy, Supported Formats, Report Issue, Feature Request.

## Monetization roadmap (future)

- Reserved ad slots (post-launch, post-quality review).
- Premium: bulk processing, ad-free, advanced PDF/image options.
- No ads during initial build; no AdSense approval guarantees.

## Development phases

| Phase | Scope |
|-------|--------|
| 0 | Investigation, architecture, docs (current) |
| 1 | Vite/React foundation, layout, i18n, theme, SEO shell, templates |
| 2 | Image tools (6) |
| 3 | PDF tools (10) |
| 4 | QR tools (4) |
| 5 | Document/text tools (5) |
| 6 | Public pages and content |
| 7 | SEO hardening, structured data, sitemap automation |
| 8 | Testing, performance, Cloudflare deployment (complete) |

## Definition of done (release)

All tools tested, all pages live, three languages, SEO/prerender in place, accurate legal/privacy copy, clean production build, deployment verified. See master prompt §20.

## Out of scope (initial)

- User accounts and database.
- Server-side file processing.
- Paid billing integration.