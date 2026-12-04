// Contenus du panneau de widgets et du menu, recopiés des prototypes NavDesktop / NavMobile / Widgets*.
// Les prototypes ne font pas autorité sur les planches : la date de démarrage est à confirmer.

/** Sous-titre qui remplace l'intitulé au survol des liens du menu (roulement). */
export const menuHints: Record<string, string> = {
  '/work/': 'Voir les projets',
  '/profil/': 'Faire connaissance',
  '/services/': 'Découvrir les services',
  '/contact/': 'Envoyer un message',
};

export const widgets = {
  cardFront: { left: 'Studio indépendant', right: 'Paris, France' },
  seal: 'SMH STUDIO · STUDIO INDÉPENDANT · PARIS ·',
  availability: {
    title: 'Disponibilité',
    cta: 'Écrire',
    items: [
      { title: 'Ouvert aux nouveaux projets', text: 'Une idée en tête ? On en parle.', tag: 'Statut', kind: 'dot' as const },
      { title: 'Prochain démarrage', text: 'À partir du 01.01.2027.', tag: 'Planning', kind: 'date' as const, month: 'Janv.', day: '01', aria: '1er janvier 2027' },
      { title: 'Un seul interlocuteur', text: 'Nour, du premier échange à la livraison.', tag: 'Fonctionnement', kind: 'img' as const, img: '7e373b51cfcf024ee795316c85f8780b' },
    ],
  },
  mini: { title: 'Disponible', text: 'Écris-moi' },
  stories: [
    { slug: 'irestore', img: 'd8656a9172a3aa5325ab4ffdd3928664', name: 'irestore', meta: '2025, Réparation tech' },
    { slug: 'cercle-jules-ferry', img: 'dd20f1a81cfdd01924bd1dc6e3ea3bdb', name: 'Cercle Jules Ferry', meta: '2023, Football' },
    { slug: 'kilira', img: '3cefa81ccd5b02e2646189fd4b038ca4', name: 'Kilira', meta: '2023, Livres d’occasion' },
  ],
};

/** État du studio selon l'heure de Paris (script du prototype). */
export function studioStatus(weekday: string, h: number): { text: string; open: boolean } {
  const we = weekday === 'Sat' || weekday === 'Sun';
  if (!we && h >= 9 && h < 19) return { text: 'Au studio', open: true };
  if (!we && h < 9) return { text: 'Réponse dès 9 h', open: false };
  if (weekday === 'Fri' || we) return { text: 'Réponse lundi', open: false };
  return { text: 'Réponse demain', open: false };
}
