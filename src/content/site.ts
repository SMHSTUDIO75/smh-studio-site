// Contenus communs, recopiés des planches de la maquette. Tutoiement conservé tel quel.
export const site = {
  name: 'SMH STUDIO',
  tagline: 'Independent brand design',
  email: 'smhstudio.pro@gmail.com',
  phone: '+33 6 68 81 58 56',
  phoneHref: 'tel:+33668815856',
  owner: 'Nour SMAHI',
  role: 'Brand designer',
  city: 'Paris',
  timezoneLabel: 'UTC+1',
  copyright: '© 2026 SMH STUDIO',
  socials: [
    { label: 'Instagram', href: '#' },
    { label: 'LinkedIn', href: '#' },
    { label: 'X', href: '#' },
  ],
  footerImage: {
    id: '8f2c6618dc4c06c5d059cc278e72ea3a',
    alt: 'La tour Eiffel et Paris vus d’en haut, en noir et blanc',
  },
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: 'Work', href: '/work/' },
  { label: 'Profil', href: '/profil/' },
  { label: 'Services', href: '/services/' },
  { label: 'Contact', href: '/contact/' },
];

export const legalNav: NavItem[] = [
  { label: 'Mentions légales', href: '/mentions-legales/' },
  { label: 'Confidentialité', href: '/confidentialite/' },
];
