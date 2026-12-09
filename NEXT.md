# Next steps — portfolio redesign

State on 2026-11-01: branch `redesign`, **nothing committed yet**. The Astro site builds cleanly (16 pages). QA with Playwright passed: no horizontal overflow at 320 / 375 / 414 / 768 / 1440 px, no console errors, and the hero auto-advances, pauses, and stays still under reduced motion. The old Jekyll site is untouched on `main`.

## 1. Ship it (in order)

- [ ] Review locally: `npm install && npm run dev`, then open http://localhost:4321
- [ ] Commit on `redesign`, push, open a PR into `main`
- [ ] **Before merging**, switch GitHub Pages to build from Actions instead of the old `gh-pages` branch:
      Repo → Settings → Pages → Source: **GitHub Actions**
      (or `gh api -X PUT repos/davidRFB/davidrfb.github.io/pages -f build_type=workflow`)
- [ ] Merge. `.github/workflows/deploy.yml` builds and deploys; it's the only workflow left (the 14 al-folio workflows are gone)
- [ ] After the first deploy, delete the stale `gh-pages` branch

## 2. Confirm facts I couldn't verify (copy is in `src/content/work/*.md` and `src/data/site.ts`)

- [ ] **Campflows**: the stack line says `Next.js · LLM pipelines · MCP server · Instagram/Meta Ads/TikTok APIs`. Next.js was detected from the live site; add the rest (DB, LLM provider, hosting). Confirm you built the MCP server
- [ ] **Campflows / Meriggiare**: the period says “Live · early access” / “Studio founded 2021”. Add your real start year at Meriggiare (also in `experience` in `site.ts`, currently “Now”)
- [ ] **PrimeLine**: the stack says `Vite · Responsive web · SEO · Quote requests`. Vite was detected; add anything else (form backend, hosting)
- [ ] **Caju**: Vite + Supabase per your CV. Confirm the native apps' stack (React Native? Capacitor? Swift/Kotlin?)
- [ ] **Gambooza**: the case says “food-waste vision products” and “~150 client sites”, both from your CV. Check you're OK naming the company publicly
- [ ] **Nautahub** (in the Meriggiare case): the details come from meriggiare.com.br. Check you can cite it

## 3. Content to add

- [ ] **The computer-vision projects you're finishing**: add one `.md` per project in `src/content/work/` (copy `gambooza.md`; `kind: product` puts it in the home diptychs; use `stat:` instead of `image:` if there's nothing to screenshot). Add it to `heroSlides` in `src/data/site.ts` if it deserves the hero (e.g. “Code for vision and operations.”)
- [ ] Better screenshots: the current ones are 1440×900 at 1×, captured headless. Replace `src/assets/work/*.png` with 2× captures, or with in-product shots (Campflows dashboard, Caju app screens), which make stronger proof than marketing homepages
- [ ] Open Graph image (`og:image` isn't set yet). A 1200×630 card with your name and headline
- [ ] Update `public/assets/pdf/cv.pdf` to match the forward deployed / AI engineer positioning
- [ ] Optional: a recent portrait. The old one is in `src/assets/portrait.jpg` but isn't used yet

## 4. Nice to have

- [ ] Custom domain (e.g. davidrfb.io): add `public/CNAME`, update `site` in `astro.config.mjs` and `public/robots.txt`
- [ ] Analytics (Plausible, or Vercel Web Analytics if you move hosting)
- [ ] Spanish/Portuguese versions of the home page (Astro i18n routing)
- [ ] `npm run check` (needs `@astrojs/check` + `typescript` as dev deps) in CI

## Design notes (so changes stay consistent)

- Editorial / “Newsprint”: warm paper, Newsreader (roman, never italic headings), IBM Plex Sans for UI, a vermilion accent used sparingly. All colours and fonts are tokens in `src/styles/tokens.css`; don't hard-code values in components
- Hero = dark photographic fold; the rest of the home is “Split Studio” diptychs (text one side, real screenshot the other, alternating)
- Page-to-page transitions use native cross-document View Transitions (`@view-transition` in `global.css`); a screenshot morphs into its case-study header via `view-transition-name: shot-<slug>`
