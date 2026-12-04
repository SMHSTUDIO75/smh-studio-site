// Page Profil, version 2 du 30/11 (planche ProfilDesktop). Contenus provisoires.
export const profil = {
  title: 'Profil',
  lead: 'La vision pour orienter ta marque, la proximité pour avancer ensemble, l’exigence pour la faire durer.',
  goTo: '(Aller à)',
  anchors: [{ id: 'valeurs', label: 'Valeurs' }, { id: 'portrait', label: 'Portrait' }, { id: 'localisation', label: 'Localisation' }],
  banner: { id: 'a49fc16aba2766c5ac98fddae79af6c0', alt: 'Pyramide gravée de motifs égyptiens tenue entre les doigts, visage flou à l’arrière-plan' },
  // Section Valeurs (about-values.html) : étiquette, grande phrase en deux tons, trois cartes courtes. Textes à valider par Nour.
  values: {
    kicker: ['Valeurs', 'Ma façon de travailler'],
    strong: 'Ce qui guide chaque projet.',
    text: 'Trois principes qui définissent ma façon de travailler avec chaque client.',
    items: [
      { title: 'Vision', text: 'Voir plus loin que le brief. Une direction claire, posée avant de dessiner.', img: { id: 'b4fbee962c3ed3c4f792974b5f18b06a', alt: 'Gravure en noir et blanc, cercles concentriques autour d’un point central' } },
      { title: 'Proximité', text: 'Un échange direct, à chaque étape. Ton rythme, tes priorités, un seul objectif.', img: { id: '38a58ccf29380b7b6a69cd314c1da6cd', alt: 'Gravure en noir et blanc, deux mains qui se rapprochent en lignes diagonales' } },
      { title: 'Exigence', text: 'Partout où ta marque apparaît. En pixels comme en print.', img: { id: '546f62337a4c05556732610d50e3e374', alt: 'Gravure en noir et blanc, trame de lignes horizontales régulières' } },
    ],
  },
  portrait: {
    bio: 'La personne qui pense, construit et suit ta marque, à chaque étape.',
    label: 'Portrait', name: 'Nour SMAHI', role: 'Brand designer',
    img: { id: '7e373b51cfcf024ee795316c85f8780b', alt: 'Portrait de Nour SMAHI' },
  },
  places: {
    kicker: ['Localisation', '(3)'],
    strong: 'Trois villes.',
    text: 'De Paris à Montpellier, en passant par Lyon.',
    items: [
      { city: 'Paris', country: 'France', img: { id: '8f2c6618dc4c06c5d059cc278e72ea3a', alt: 'La tour Eiffel et Paris vus d’en haut, en noir et blanc', pos: '85% 50%' } },
      { city: 'Lyon', country: 'France', img: { id: '279a46c206286c2b13eacbd78fb40881', alt: 'Carte postale ancienne de Lyon, la colline de Fourvière avec sa basilique et sa tour métallique' } },
      { city: 'Montpellier', country: 'France', img: { id: 'fc93b2dd7b6eefa5c5e70652f30cac1c', alt: 'Carte postale ancienne de Montpellier, une place animée devant la Grande Maison' } },
    ],
  },
  contact: { kicker: ['Contact', 'Nouveaux projets'], text: 'Une marque à lancer, une image à repenser : écris-moi, on en parle.', cta: 'Envoyer un message' },
  widget: { title: 'Projets', text: 'Voir les études de cas', meta: 'Tous les projets', img: '830f88273ad2682d4f63d24c78b1c83f' },
};
