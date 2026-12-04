export const home = {
  showreel: { id: 'b3507a9e06fae84f011d765b7b6b95c8' },
  intro: {
    lead: 'Branding, direction artistique, interfaces UI/UX.',
    rest: ' Le studio travaille aux côtés de marques ambitieuses, pour qui le design est un levier stratégique. Basé à Paris.',
  },
  selection: { title: 'Sélection', slugs: ['irestore', 'cercle-jules-ferry', 'kilira'] as const, all: 'Tous les projets' },
  services: {
    title: 'Services',
    subtitle: 'Stratégie, marque, digital, campagne',
    all: 'Tout voir',
    cards: [
      {
        anchor: 'marque', title: 'Marque', text: 'Un système d’identité qui rend la marque reconnaissable partout.',
        tag: 'Cercle Jules Ferry', meta: 'Branding, identité de marque, direction artistique',
        image: { id: '7c40a750c707ca6fc58a38edfaff278b', alt: 'Écusson du Cercle Jules Ferry, avant et après le rebranding', bg: '#ffffff' },
        thumb: null,
      },
      {
        anchor: 'digital', title: 'Digital', text: '',
        tag: 'irestore', meta: 'UI/UX design, interfaces web et mobile',
        image: { id: '5a6002c6e55f36332cce5e8c665e7d09', alt: 'Publications irestore pour les réseaux sociaux', bg: '#202020' },
        thumb: { id: 'ac4b4956224f814dfcb8a0c5349aa0bf' },
      },
      {
        anchor: 'campagne', title: 'Campagne', text: '',
        tag: 'Kilira', meta: 'Print, social media, photographie',
        image: { id: '1658e0171537d5fd4805e851fb151355', alt: 'Affiche Kilira tenue en main', bg: '#202020' },
        thumb: { id: '351a37b7d8214d7834ac87b51f799cbc' },
      },
    ],
  },
  contact: {
    title: 'Contact',
    subtitle: 'Quelle que soit l’idée.',
    rows: [
      { title: 'Nouveau projet', text: 'Une marque à créer, à refaire ou à étendre.', email: true },
      { title: 'Collaboration', text: 'Studios et indépendants.', email: true },
      { title: 'Réseaux', socials: true },
    ],
  },
} as const;
