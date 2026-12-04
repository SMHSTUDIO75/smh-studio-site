// Page Services (planche ServicesDesktop). Textes de Nour du 29/11.
// Visuels par service : la planche desktop ne montre que celui de Stratégie ; les autres reprennent
// les visuels des cartes Services de l'accueil, à confirmer sur ServicesMobile.
export const services = {
  title: 'Services',
  lead: 'Stratégie, identité, interfaces et campagnes, pensées comme un tout, sous une seule direction.',
  goTo: '(Aller à)',
  banner: { id: 'fc8bfd9e8b0f9625baa939788c920fb2', alt: 'Nour SMAHI de dos à son bureau, devant un ordinateur portable et une tablette, en noir et blanc' },
  kicker: ['Services', 'Expertises SMH STUDIO'],
  intro: 'Quatre disciplines complémentaires, menées ensemble pour donner à chaque marque une image cohérente.',
  items: [
    { id: 'strategie', name: 'Stratégie', text: 'Analyse, positionnement et architecture de marque : poser les bases avant de dessiner, pour que chaque choix ait un sens.', list: ['Positionnement de marque', 'Analyse de marché', 'Architecture de marque', 'Rebranding', 'Stratégie UX'], img: { id: 'd8656a9172a3aa5325ab4ffdd3928664', alt: 'Kiosque irestore dans un centre commercial, clients au comptoir', bg: undefined as string | undefined } },
    { id: 'marque', name: 'Marque', text: 'Logotype, typographie, couleurs et règles d’usage : un système d’identité qui rend la marque reconnaissable partout.', list: ['Identité de marque', 'Logotype', 'Direction artistique', 'Typographie', 'Charte graphique', 'Signalétique'], img: { id: '7c40a750c707ca6fc58a38edfaff278b', alt: 'Écusson du Cercle Jules Ferry, avant et après le rebranding', bg: '#ffffff' } },
    { id: 'digital', name: 'Digital', text: 'UI design, UX et design system : des interfaces web et mobile claires, cohérentes avec la marque et pensées pour l’usage.', list: ['UI design', 'UX design', 'Webdesign', 'Prototypage', 'Design system'], img: { id: '5a6002c6e55f36332cce5e8c665e7d09', alt: 'Publications irestore pour les réseaux sociaux' } },
    { id: 'campagne', name: 'Campagne', text: 'Print, social media et photographie : les codes de la marque déclinés sur chaque support, avec la même précision.', list: ['Print & affichage', 'Social media', 'Photographie', 'Textile & merchandising'], img: { id: '1658e0171537d5fd4805e851fb151355', alt: 'Affiche Kilira tenue en main' } },
  ],
  clients: {
    kicker: ['Clients', 'Partenaires SMH STUDIO'],
    strong: 'Clients.',
    text: 'Un partenaire pour les enseignes qui grandissent, les marques qui se lancent et les clubs qui rassemblent.',
    logos: [
      { id: '3aaa266468f8e7d69e71e75e60bc1577', alt: 'irestore' },
      { id: '5651a9779e5ed2e5a706b1de5ea69e0b', alt: 'Cercle Jules Ferry' },
      { id: '9e1cc7c77854370c549a7bd464f2615e', alt: 'Kilira' },
      { id: 'aac3aef057a5b6e1833ab052a36aa51a', alt: 'auxaauto.fr' },
      { id: '9afd28aa1a55bcc38792ffccf8135518', alt: 'Le Pass' },
      { id: '0ef1127f29cdd130fe332c8c7ba5ee66', alt: 'Ayna Events' },
    ],
    quote: 'Ultra satisfait du travail, je ne pensais pas trouver un travail aussi qualitatif. Il est vraiment passionné par son travail et ça s’est ressenti à travers nos différents entretiens et échanges. Il a le sens de l’organisation rien n’est fait au hasard, et son côté créatif a tout simplement fait la différence.',
    author: 'Mounir Benabidi', authorRole: 'Gérant, irestore',
    caseStudy: { slug: 'irestore', label: 'Étude de cas', img: { id: '56b418b72d23f945c7b0033349c3dda3', alt: 'Boutique irestore de La Baule, comptoir blanc et enseigne au checkmark' } },
  },
  contact: { kicker: ['Contact', 'Démarrer un projet'], text: 'Une marque à lancer, une image à repenser : écris-moi, on en parle.', cta: 'Envoyer un message' },
};
