# Development

Type: Reference · Scope: coderats-startup · Verified: 2026-11-22 (first version of the site, SPEC-002)

## Stack

Next.js 16 (App Router) + React 19 + TypeScript, exported as static files (`output: 'export'` → `out/`).
Mona Sans (OFL, same family as coderats.club) is self-hosted from `app/fonts/` via `next/font/local`.
Node 20.9 or later (`.nvmrc`).

## Commands

| Command | What |
|---|---|
| `npm run dev` | Dev server on http://localhost:3000 |
| `npm run build` | Static export to `out/` |
| `npm start` | Serve `out/` locally (`scripts/serve-out.mjs`, `PORT` env, default 3000) |
| `npm run lint` | ESLint (Next core-web-vitals + TypeScript) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Vitest: content rules, trail generator, page structure |
| `npm run test:e2e` | Playwright + axe against the built site (builds first; first run: `npx playwright install chromium`) |

**Gate** (run before every PR; CI runs the same):
`npm ci && npm run lint && npm run typecheck && npm test && npm run build && npm run test:e2e`

## Structure

```
app/          layout (fonts, metadata, theme script), page, not-found, robots, sitemap, OG image
components/   one component per section + header, footer, theme toggle, trail, wordmark
content/      all pt-BR copy: site.ts (sections), founders.ts, changelog.ts
lib/          trail.ts (seeded evolution series), site-url.ts
styles/       tokens.css (color/type/space, light + dark), site.css
tests/        Vitest unit tests
e2e/          Playwright + axe tests
scripts/      serve-out.mjs
```

## Editing content

Change text in `content/`, never in components. Each claim carries the spec tag (`decidido`, `proposta`,
`aberto`); `aberto` items are never rendered. When the site changes in a way visitors notice, add a line
to `content/changelog.ts` (shown in the footer). `tests/content.test.ts` checks the founders list, the
product statuses, the commitments block and a denylist of invented claims.

## Themes and motion

Dark is the default. Light comes from `prefers-color-scheme` or the toggle in the header, which cycles
system → light → dark and stores the choice in `localStorage` (`coderats-theme`); an inline script in
`<head>` applies it before paint. Motion: the hero strike-through and the trail draw, both off under
`prefers-reduced-motion`.

## Configuration

| Env | Default | Use |
|---|---|---|
| `SITE_URL` | `http://localhost:3000` | Absolute URLs in metadata, `robots.txt`, `sitemap.xml`. Set it at build time once the domain is decided. |

## Deploy

Not deployed yet. Hosting and domain are open in SPEC-002 (Q1). The output is plain static files in
`out/`, so any static host works; the host should send `Content-Security-Policy: default-src 'self';
script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:`,
`Referrer-Policy: strict-origin-when-cross-origin` and `X-Content-Type-Options: nosniff`.
