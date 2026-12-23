# SmartToolsHub — Development Guide

## Prerequisites

- Node.js 20 LTS (18+ minimum)
- npm 10+
- Modern Chromium, Firefox, or Safari for manual QA

## Conventions (planned)

| Area | Rule |
|------|------|
| Language | JavaScript ES6+, JSX, no TypeScript unless later approved |
| Components | PascalCase files; one primary export |
| Hooks | `use*` prefix |
| Services | Pure functions; no React imports |
| Config | No UI in `config/` |
| Strings | i18n keys only in components (no hardcoded user-facing copy) |
| Styles | Tailwind first; `globals.css` for tokens and fonts only |

## Naming

- Routes: kebab-case slugs (`image-compressor`).
- Translation keys: dot notation (`tools.imageCompressor.title`).
- Tool IDs: camelCase in config (`imageCompressor`).

## Component guidelines

- Props-driven reusable components in `components/`.
- Tool-specific UI stays under `features/.../tools/<name>/`.
- Keep files under ~250 lines; extract when logic or JSX repeats twice.

## Error handling standard

1. Validate early (type, size, empty).
2. Map errors to i18n keys (`errors.fileTooLarge`).
3. Show `Alert` or toast; never raw `error.stack` in UI.
4. Log dev-only details with `import.meta.env.DEV` guards.

## Processing standard

- Disable primary action while `status === 'processing'`.
- Progress UI for multi-page PDF or batch images.
- Always revoke blob URLs in `reset()` and `useEffect` cleanup.

## Git workflow

- One phase per branch recommended (`phase-1-foundation`).
- Focused commits; no secrets in repo.
- `.env` local only; `.env.example` for public vars.

## Linting and format (Phase 1)

- ESLint (`eslint-plugin-react`, `react-hooks`).
- Prettier optional but consistent.
- `npm run lint` in CI later.

## Adding a new tool

1. Register in `config/tools.js`.
2. Add route in `app/router.jsx` (lazy).
3. Create feature folder + `tool.config.js`.
4. Add en/gu/hi strings under `tools.*`.
5. Extend sitemap script.
6. Document in `TOOL_DOCUMENTATION.md`.
7. Unit test processor; Playwright smoke optional.

## Constants

- Max file sizes: `constants/fileLimits.js`
- MIME allowlists: per `tool.config.js` or shared `constants/mime.js`

## Dependencies policy

- Prefer native APIs (Canvas, File API) before packages.
- Justify new deps in PR/commit message.
- Pin compatible versions in `package.json`.

## Accessibility checklist (per page)

- Semantic headings (one `h1` per view).
- Labels on all inputs.
- Focus visible; keyboard operable upload (`<input type="file">` + button).
- `aria-live` for processing results where helpful.