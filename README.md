# davidrfb.github.io

Portfolio of David R. Figueroa Blanco, forward deployed engineer. Built with [Astro](https://astro.build) (Vite) and deployed to GitHub Pages by `.github/workflows/deploy.yml`.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Where things live

| What | Where |
| --- | --- |
| Case studies (home diptychs + `/work/<slug>/`) | `src/content/work/*.md` |
| Lab notebook posts (`/writing/<slug>/`) | `src/content/writing/*.md` |
| Hero rotator, experience, publications, contact links | `src/data/site.ts` |
| Colours, type, spacing | `src/styles/tokens.css` |
| Screenshots | `src/assets/work/` (1440×900 PNG, optimized to webp at build) |
| CV PDF (old URL kept) | `public/assets/pdf/cv.pdf` |

Old Jekyll URLs (`/blog/...`, `/projects/...`, `/cv/`) redirect via `redirects` in `astro.config.mjs`.
