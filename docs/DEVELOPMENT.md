# Development

Type: Reference · Scope: coderats-startup · Verified: 2026-11-30 (contact section; live on Vercel at about.coderats.club; English default + Portuguese at /pt/, icon theme toggle; first version 2026-11-22, SPEC-002)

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
app/          (en)/ and (pt)/pt/: one root layout + page + share image per language; global-not-found (bilingual 404), robots, sitemap
components/   home (the page for a locale), one component per section + header (language switch, icon theme toggle), footer, belief diagram, trail, wordmark, rich (emphasis)
content/      all copy: en.ts and pt.ts (one Dictionary each, types.ts), index.ts (locales, open topics), founders.ts
lib/          root.tsx (shared <html>, fonts, metadata, hreflang), trail.ts (seeded evolution series), site-url.ts
styles/       tokens.css (color/type/space, light + dark), site.css
tests/        Vitest unit tests
e2e/          Playwright + axe tests
scripts/      serve-out.mjs (static server), make-og.mjs (social image)
```

## Editing content

Change text in `content/`, never in components, and always in **both** `en.ts` and `pt.ts` (the shared `Dictionary`
type makes a missing key fail typecheck; a test checks both have the same structure). English is the default at
`/`; Portuguese is at `/pt/`. There is no automatic redirect by browser language (static export); the header
links to the other language. Page order: Hero, Belief, Vision, Ecosystem, The CodeRats way, Manifesto, People, Contact. The company
contact is `contato@coderats.club` (Contact section and footer, `mailto:` only: no forms). Inline emphasis uses `*itálico*` and `**negrito**` (rendered by `components/rich.tsx`;
no other markup). Brand claims carry the spec tag (`decidido`, `proposta`); undecided topics live in `open`
with `aberto` and are never rendered. Founders live in `content/founders.ts` with role and GitHub handle (linked in the People section); the area of each role
is translated in `people.areas`;
an optional `email` is shown only when set; never invent one.

`tests/content.test.ts` checks the founders and roles, the product addresses, the commitments, a denylist of
invented claims (one list per language), that no number appears in the copy, and that emphasis markers are
balanced. Each language has its own share image mirroring the hero; regenerate both with `make-og.mjs` when the
hero changes. Unmatched URLs get `app/global-not-found.tsx` (Next `experimental.globalNotFound`, needed because
there is one root layout per language).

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

Hosted on **Vercel** (team `code-rats`, project `coderats-startup`) at **https://about.coderats.club**.
Every push to `main` deploys production; every PR gets a preview URL. DNS: a CNAME `about` in the
`coderats.club` zone at Hostinger points to the Vercel target shown in Vercel → Settings → Domains (do not
touch the zone's other records: they serve coderats.club in production). `SITE_URL=https://about.coderats.club`
is set for Production in Vercel → Settings → Environment Variables. The output is plain static files in
`out/`, so any static host would work. Security headers are **not set yet** (workspace known issue); to add
them, use a `vercel.json` `headers` block with the values below. The export inlines Next's bootstrap scripts and the theme script, so a CSP
needs `'unsafe-inline'` for scripts (or per-build hashes): `default-src 'self'; script-src 'self'
'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'`,
`Referrer-Policy: strict-origin-when-cross-origin` and `X-Content-Type-Options: nosniff`.
