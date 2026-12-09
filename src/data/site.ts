import caju from '../assets/work/caju.png';
import campflows from '../assets/work/campflows.png';
import primeline from '../assets/work/primeline.png';
import polymerase from '../assets/research/polymerase.png';

export const profile = {
  name: 'David R. Figueroa Blanco',
  short: 'David Figueroa',
  role: 'Forward Deployed Engineer',
  location: 'Madrid',
  languages: 'English, Spanish, Portuguese and Italian',
  email: 'david.refibla@gmail.com',
  github: 'https://github.com/davidRFB',
  linkedin: 'https://www.linkedin.com/in/david-figueroa-6636b9237/',
  cv: '/assets/pdf/cv.pdf',
  description:
    'Forward deployed engineer with a PhD in data science. I build AI products, data pipelines and computer-vision systems with the people who use them.',
};

/**
 * Hero rotator: "Code for {phrase}" with the matching project behind it.
 * Add, remove or reorder freely — the hero adapts to any length.
 */
export const heroSlides = [
  {
    phrase: 'people and communities',
    image: caju,
    project: 'Caju Social Club',
    note: 'Community platform · web, iOS, Android',
    href: '/work/caju-social-club/',
  },
  {
    phrase: 'marketing and automation',
    image: campflows,
    project: 'Campflows',
    note: 'AI workflow for social media agencies',
    href: '/work/campflows/',
  },
  {
    phrase: 'business and reach',
    image: primeline,
    project: 'PrimeLine Seal Solutions',
    note: 'Lead site for a Melbourne contractor',
    href: '/work/primeline/',
  },
  {
    phrase: 'science and discovery',
    image: polymerase,
    project: 'PhD · IIT Genoa',
    note: 'Deep learning and simulation for drug design',
    href: '/work/phd-drug-design/',
  },
];

export const experience = [
  { period: 'Now', role: 'Co-founder & tech lead', org: 'Meriggiare Studio' },
  { period: '2025 – now', role: 'Founder & full-stack developer', org: 'Caju Social Club' },
  { period: '2025 – 2026', role: 'Data & MLOps engineer', org: 'Gambooza' },
  { period: '2024', role: 'Google Summer of Code mentor', org: 'DeepChem' },
  { period: '2020 – 2024', role: 'PhD, Data Science & Computation', org: 'University of Bologna · IIT Genoa' },
  { period: '2018 – 2020', role: 'MSc, Chemistry', org: 'Universidad de los Andes' },
  { period: '2013 – 2018', role: 'BSc, Chemistry', org: 'Universidad de los Andes' },
];

export const papers = [
  {
    year: 2024,
    title: 'Correct nucleotide selection is confined at the binding site of polymerase enzymes',
    authors: 'Figueroa Blanco D. R., Vidossich P., De Vivo M.',
    venue: 'Journal of Chemical Information and Modeling 64, 5285–5294',
    doi: '10.1021/acs.jcim.4c00696',
    first: true,
  },
  {
    year: 2023,
    title: 'Mode of action of p-quinone derivatives with trypanocidal activity studied by experimental and in silico models',
    authors: 'Ballesteros-Casallas A., … Figueroa D., … Paulino M.',
    venue: 'European Journal of Medicinal Chemistry 246, 114926',
    doi: '10.1016/j.ejmech.2022.114926',
    first: false,
  },
  {
    year: 2022,
    title: 'Influence of steric effect on the pseudo-multicomponent synthesis of N-aroylmethyl-4-arylimidazoles',
    authors: 'Elejalde-Cadena N. R., García-Olave M., Figueroa D., Vidossich P., Miscione G. P., Portilla J.',
    venue: 'Molecules 27, 1165',
    doi: '10.3390/molecules27041165',
    first: false,
  },
];
