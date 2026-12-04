// Projets. Les pages projet sont complétées à partir des planches Projet*, ProjetCjf*, ProjetKilira*.
export type Project = {
  slug: string;
  name: string;
  summary: string; // phrase courte (cartes)
  year: string;
  sector: string;
  cover: { id: string; alt: string; bg: string; portraitFit?: 'contain' }; // contain dans les cadres en portrait (4:5)
  coverMobile?: { id: string }; // la maquette mobile utilise une autre image pour CJF
  thumb?: { id: string; bg: string };
  intro?: string; // paragraphe de la Sélection (accueil desktop)
  // Vignette 40 px de l’étiquette de la Sélection (capture Koto) : image carrée recadrée, ou logo blanc 2:1 posé sur un fond.
  logo?: { id: string; bg?: string; mark?: boolean };
};

export const projects: Project[] = [
  {
    slug: 'irestore',
    logo: { id: 'b29879ac53ab261cb043993cd69420fe' },
    name: 'irestore',
    summary: 'Le rebranding d’un réparateur orléanais',
    year: '2025',
    sector: 'Réparation tech',
    cover: { id: 'a7eff4154d16ccd14592398c46d67c70', alt: 'Logo et signature irestore sur fond blanc', bg: '#fefefe', portraitFit: 'contain' },
    thumb: { id: 'b29879ac53ab261cb043993cd69420fe', bg: '#92dfa7' },
    intro:
      'Certaines choses ne changeront jamais chez irestore. Depuis plus de quinze ans à Orléans, l’enseigne fait durer les appareils, et rien ne repart sans être vérifié. Mais irestore grandit aujourd’hui au-delà de son premier magasin. Or confier son téléphone, c’est confier ses photos, ses messages, ses comptes. L’équipe d’irestore a fait appel au studio pour repenser un logo connu de toute une ville, pour montrer le résultat plutôt que l’outil, l’étendre à chaque point de vente et le rendre durable.',
  },
  {
    slug: 'cercle-jules-ferry',
    logo: { id: '1736b99ffd30f02f1ded447f5b4175f9' },
    name: 'Cercle Jules Ferry',
    summary: 'Le rebranding d’un club de football',
    year: '2023',
    sector: 'Football',
    cover: { id: 'dd20f1a81cfdd01924bd1dc6e3ea3bdb', alt: 'Maillot du Cercle Jules Ferry avec le nouvel écusson', bg: '#202020' },
    coverMobile: { id: '2c8bc736ef11ac7166b805337b37ab8f' },
    intro:
      'Au Cercle Jules Ferry, tout part du nom. Le club rassemble ses joueurs autour de valeurs simples : l’unité, la solidarité, la cohésion. Il lui fallait une image qui les porte. Le club a fait appel au studio pour reconstruire son écusson autour de la forme qui lui donne son nom, le cercle, en lignes pures et équilibrées, puis le porter sur les nouveaux maillots, sur le terrain comme en dehors.',
  },
  {
    slug: 'kilira',
    logo: { id: '9e1cc7c77854370c549a7bd464f2615e', bg: '#2c3753', mark: true },
    name: 'Kilira',
    summary: 'L’identité d’une marque de livres d’occasion',
    year: '2023',
    sector: 'Livres d’occasion',
    cover: { id: 'fa05c3e5df777a0b1418b5fa48466630', alt: 'Logotype Kilira sur fond bleu', bg: '#2c3753', portraitFit: 'contain' },
    intro:
      'Chez Kilira, un livre n’a jamais fini sa vie. La marque vend des livres d’occasion et les fait passer d’un lecteur à l’autre. Pour porter cette idée de transmission, elle a confié au studio son identité complète : un logotype construit en deux entités, une direction graphique entre structure et mouvement, déclinée de l’affiche à la papeterie, pour que chaque objet relie un lecteur à celui d’avant.',
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

/** Boucle des projets : irestore → CJF → Kilira → irestore. */
export function nextProject(slug: string): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
