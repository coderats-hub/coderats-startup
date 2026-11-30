# Development

Type: Reference · Scope: coderats-startup · Verified: 2026-11-30 (SITE_URL resolution on Vercel; first version 2026-11-22, SPEC-002)

## Stack

Next.js 16 (App Router) + React 19 + TypeScript, exported as static files (`output: 'export'` → `out/`).
Mona Sans (OFL, same family as coderats.club) is self-hosted from `app/fonts/` via `next/font/local`.
Node 20.9 or later (`.nvmrc`).

## Commands

| Command | What |
|---|---|
| `npm run dev` | Dev server on http://localhost:3000 |
| `npm run build` | Static export to `out/` (needs `SITE_URL` outside Vercel, see Configuration) |
| `npm start` | Serve `out/` locally (`scripts/serve-out.mjs`, `PORT` env, default 3000) |
| `npm run lint` | ESLint (Next core-web-vitals + TypeScript) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Vitest: content rules, trail generator, page structure |
| `npm run test:e2e` | Playwright + axe against the built site (builds with `SITE_URL=http://localhost:4173`; first run: `npx playwright install chromium`) |
| `node scripts/make-og.mjs` | Regenerate `app/opengraph-image.png` after changing the hero claim |

**Gate** (run locally before every PR; there is no CI, as the organization has no GitHub Actions quota):
`npm ci && npm run lint && npm run typecheck && npm test && npm run build && npm run test:e2e`

## Structure

```
app/          layout (fonts, metadata, theme script), page, not-found, robots, sitemap, opengraph-image.png
components/   one component per section + header, footer, theme toggle, belief diagram, trail, wordmark, rich (emphasis)
content/      all pt-BR copy: site.ts (sections, in page order), ui.ts (metadata, labels, footer, 404), founders.ts
lib/          trail.ts (seeded evolution series), site-url.ts
styles/       tokens.css (color/type/space, light + dark), site.css
tests/        Vitest unit tests
e2e/          Playwright + axe tests
scripts/      serve-out.mjs (static server), make-og.mjs (social image)
```

## Editing content

Change text in `content/`, never in components. Page order: Hero, Crença, Visão, Ecossistema, Jeito CodeRats,
Manifesto, Pessoas. Inline emphasis uses `*itálico*` and `**negrito**` (rendered by `components/rich.tsx`;
no other markup). Brand claims carry the spec tag (`decidido`, `proposta`); undecided topics live in `open`
with `aberto` and are never rendered. Founders live in `content/founders.ts` with role, area and GitHub handle (linked in the People section);
an optional `email` is shown only when set; never invent one.

`tests/content.test.ts` checks the founders and roles, the product addresses, the commitments, a denylist of
invented claims, that no number appears in the copy, and that emphasis markers are balanced. The OG image
mirrors the hero; regenerate it with `make-og.mjs` when the hero changes.

## Themes and motion

Dark is the default. Light comes from `prefers-color-scheme` or the header toggle, which switches to the
opposite of the theme on screen and stores the choice in `localStorage` (`coderats-theme`); an inline
script in `<head>` applies it before paint. Colors: the company is monochrome; product colors (Club violet, Education orange, Enterprise green) mark
small details only: the struck hero lines, the belief diagram, product rules and dots. Motion: only the hero
strike-through, off under
`prefers-reduced-motion`. Under `forced-colors` the strike falls back to `text-decoration: line-through`.

## Configuration

| Env | Default | Use |
|---|---|---|
| `SITE_URL` | On Vercel: `https://$VERCEL_PROJECT_PRODUCTION_URL` in production, `https://$VERCEL_URL` in previews. Elsewhere, a production build without it fails. `http://localhost:3000` in dev/test | Absolute URLs in metadata, `robots.txt`, `sitemap.xml` (`lib/site-url.ts`). `SITE_URL` always wins, so set it once the final domain is attached if Vercel's production domain is not the one to advertise. Local check: `SITE_URL=http://localhost:3000 npm run build && npm start`. |

## Deploy

Not deployed yet. Hosting and domain are open in SPEC-002 (Q1). The output is plain static files in
`out/`, so any static host works. The export inlines Next's bootstrap scripts and the theme script, so a CSP
needs `'unsafe-inline'` for scripts (or per-build hashes): `default-src 'self'; script-src 'self'
'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'`,
`Referrer-Policy: strict-origin-when-cross-origin` and `X-Content-Type-Options: nosniff`.
