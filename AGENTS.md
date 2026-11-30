# coderats-startup — agent guide

The CodeRats institutional website. Cross-repo rules live in the workspace `AGENTS.md`
(`coderats-hub/coderats-workspace`); follow them too. Setup and gates: `docs/DEVELOPMENT.md`.

## Repo rules

1. **Copy is in English (default, `/`) and Portuguese (pt-BR, `/pt/`) and lives only in `content/`
   (`en.ts`, `pt.ts`, one `Dictionary` type).** Every change goes into both languages in the same commit.
   Components never hold text. Docs, code comments,
   commits, issues and PRs are in English (workspace `AGENTS.md` hard rule 11, coderats-workspace#11).
2. **Never invent facts.** No customer numbers, achievements, partners, investments, certifications,
   prices or plans. Founders appear with name and role only. `tests/content.test.ts` enforces a denylist in
   each language;
   extend it, never weaken it.
3. **Spec tags matter.** Content marked `aberto` (undecided, e.g. voting rules) is never rendered.
   Brand content changes start in the workspace (`docs/product/brand.md`), then come here.
4. **Static and private by default.** `output: 'export'`; no backend, cookies, analytics, forms,
   embeds or third-party requests at runtime (fonts are self-hosted). Adding any needs a spec change.
5. **Design:** tokens in `styles/tokens.css` only (no raw colors in components); dark is the default
   theme, light must stay WCAG AA; one bold moment (the hero headline), everything else quiet; respect
   `prefers-reduced-motion` and `forced-colors`. Use the official wordmark (`components/wordmark.tsx`); no logo redesign.
6. Branches: `feature/<issue>-<slug>` off `main`; Conventional Commits with scope.
