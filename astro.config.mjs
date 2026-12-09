// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const mano = [
  ['2024', 'mano-01-baseline'],
  ['2024', 'mano-02-data-leakage'],
  ['2024', 'mano-03-hyperparameter-optimization'],
  ['2024', 'mano-04-landmark-experiment'],
  ['2024', 'mano-05-word-correction'],
  ['2025', 'mano-06-web-deployment'],
];

export default defineConfig({
  site: 'https://davidrfb.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark-dimmed' } },
  },
  // Keep links from the old Jekyll/al-folio site working.
  redirects: {
    '/blog/': '/writing/',
    ...Object.fromEntries(mano.map(([y, s]) => [`/blog/${y}/${s}/`, `/writing/${s}/`])),
    '/projects/': '/#work',
    '/projects/1_ai_drug_design/': '/work/phd-drug-design/',
    '/projects/2_polymerase_modeling/': '/work/phd-drug-design/',
    '/projects/3_deepchem/': '/work/phd-drug-design/',
    '/projects/4_event_app/': '/work/caju-social-club/',
    '/publications/': '/#research',
    '/cv/': '/assets/pdf/cv.pdf',
  },
});
