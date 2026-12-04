// Contenu détaillé des pages projet (planches ProjetDesktop, ProjetCjf*, ProjetKilira*).
// Blocs du catalogue Koto : full (16:9), duo (2 × 4:5), trio (grand 4:5 à gauche, deux à droite), band (ratio libre).
export type Img = { id: string; alt: string; bg?: string; pos?: string; fit?: 'cover' | 'contain' };
export type Block =
  | { kind: 'full'; img: Img; ratio?: string }
  | { kind: 'duo'; imgs: [Img, Img] }
  | { kind: 'trio'; imgs: [Img, Img, Img] };
export type Chapter = { id: string; label: string; title: string; body: string[]; blocks: Block[] };
export type ProjectPage = { credits: string; chapters: Chapter[] };

const f = (id: string, alt: string, extra: Partial<Img> = {}): Block => ({ kind: 'full', img: { id, alt, ...extra } });
const i = (id: string, alt: string, extra: Partial<Img> = {}): Img => ({ id, alt, ...extra });

export const projectPages: Record<string, ProjectPage> = {
  irestore: {
    credits: 'Client : irestore. Direction artistique, design et photographie : SMH STUDIO.',
    chapters: [
      {
        id: 'contexte', label: 'Contexte', title: 'Une confiance à rendre visible',
        body: [
          'Confier son téléphone à un réparateur, c’est lui confier ses photos, ses messages, ses comptes. Expert en réparation tech, irestore gagne cette confiance depuis plus de quinze ans et s’est imposé comme l’une des adresses de référence à Orléans. Prête à grandir au-delà de son premier magasin, l’enseigne voulait une image aussi précise et fiable que son travail.',
          'Notre réponse tient en un signe : le checkmark. C’est lui qui valide un diagnostic, une pièce changée, un appareil remis en état. Partout, il porte la même promesse : un travail vérifié.',
        ],
        blocks: [
          { kind: 'trio', imgs: [i('aef6eecf8b8f71c830148bab901c6114', 'Grille de construction du checkmark irestore'), i('2e8b9594425c560fd679c3eee51f6b18', 'Logo irestore gravé sur le châssis d’un smartphone ouvert'), i('a4e409577c142d271f64842bae220d3a', 'Checkmark irestore blanc sur fond vert')] },
          f('2aa6b19e965308fc5023dd5e78bcac9c', 'Smartphones alignés dans le losange vert d’irestore'),
        ],
      },
      {
        id: 'identite', label: 'Identité', title: 'Montrer le résultat, pas l’outil',
        body: [
          'En 2014, irestore se présente avec un monogramme. En 2017, une clé et un tournevis prennent le relais. Deux logos, un même réflexe : montrer le métier par ses outils. Nous avons inversé la logique. Le checkmark devient le signe de la marque, accompagné d’un logotype sur mesure en minuscules et de la signature « Réparez plus, remplacez moins ».',
          'Autour de ce noyau, un label « +15 ans d’expertise » vient rassurer, et chaque boutique reçoit son propre bloc-marque : le nom de la ville, en vert, sous le logotype.',
        ],
        blocks: [
          { kind: 'full', ratio: '1072 / 329', img: i('36efef6dc9686b3f3ab87dbd5fa01c90', 'Logos d’irestore en 2014, 2017 et 2023', { bg: '#ffffff' }) },
          f('6471c4fb9644e5fa8cdff6f0c783c17a', 'Sac blanc au logo et à la signature irestore'),
          f('1930cee7ff28642246a14e95fbdd5de5', 'Labels irestore 10 ans d’expérience et +15 ans d’expertise'),
          { kind: 'duo', imgs: [i('10cdb32afa98fb820cb442cd91e9592b', 'Blocs-marques irestore Baule, Orléans, Saint Jean et Drive'), i('6666240ab54b427511fbf05e0e9f556f', 'Mug vert au checkmark irestore')] },
        ],
      },
      {
        id: 'systeme-graphique', label: 'Système graphique', title: 'Des codes propriétaires',
        body: [
          'La palette se resserre sur trois couleurs : le noir pour la rigueur, le blanc pour la respiration, et le vert, couleur universelle de la validation. Répété, le checkmark donne naissance à deux motifs, l’un en aplat, l’autre en filet. Ils suffisent à identifier irestore, même sans logo.',
          'La typographie Poppins, une linéale géométrique aux formes rondes, prolonge le dessin du logotype et garantit une lecture immédiate des prix et des services.',
        ],
        blocks: [
          f('5b71da0dd5e3f979a84c3befad088e64', 'Palette irestore : vert clair, blanc et noir, et leurs teintes'),
          { kind: 'duo', imgs: [i('30a1c49e85d77cf869a33559f13fe40f', 'Motif irestore en aplat'), i('5ea3ceeedbb440bbb401af89e63ee22e', 'Motif irestore en filet')] },
          f('eb20f667eb3dfdb4121d5e289aacede8', 'Spécimen de la typographie Poppins'),
        ],
      },
      {
        id: 'applications', label: 'Applications', title: 'Une même grammaire sur chaque support',
        body: ['Kakémonos, cartes de visite, tenues, van, icône d’application : chaque support reprend les mêmes repères, le checkmark, les motifs et le vert. Sur les cartes de visite, chaque boutique affiche son propre bloc-marque. Sur les kakémonos, un détail complète l’ensemble : le « re » d’irestore, passé en vert dans les mots clés, comme « REconditionné » ou « REdémarrer ».'],
        blocks: [
          f('e4fd9ba8e521f03b56af6dd2b8c185f6', 'Trois kakémonos irestore'),
          f('a71bcb1d473e97d545f331d2cfe03cc2', 'Cartes de visite irestore'),
          { kind: 'trio', imgs: [i('1b471d2618e8c7b1c927e274a35186a8', 'Tee-shirt blanc au checkmark irestore'), i('92d65b1a32f415c2a06bf9030d0a7eef', 'Van irestore aux couleurs de la marque'), i('72750d4e19ce36972f63d1e876adec48', 'Icône de l’application irestore sur un écran de smartphone', { bg: '#000000', pos: '50% 16%' })] },
        ],
      },
      {
        id: 'photographie', label: 'Photographie', title: 'La casse, sans artifice',
        body: [
          'Nous avons réalisé nous-mêmes les prises de vue utilisées sur les supports de communication d’irestore. Un seul objectif : montrer les dégâts que la marque répare.',
          'Vitre éclatée, châssis tordu, composants à nu : chaque appareil est photographié sans artifice, pour que la casse occupe toute l’image. Le client y reconnaît sa propre panne, et comprend qu’elle se répare.',
        ],
        blocks: [
          f('6f9d57227932e60d257059769dac0649', 'Smartphone ouvert posé sur une pierre'),
          { kind: 'trio', imgs: [i('0e46085b94f26c958606c412164e43ae', 'Dos de smartphone à la vitre éclatée'), i('6129f6c2580b0fc801b4b0c8ef554cea', 'Smartphone au châssis tordu, vu de profil'), i('0d20599acd5a039f48ed8fdca7a8fbc8', 'Smartphone ouvert, vu de profil')] },
          f('18ab4822183c47397f5fbaa834cb3f6c', 'Pile de smartphones cassés'),
        ],
      },
      {
        id: 'campagne', label: 'Campagne', title: 'Reconnaissable au premier coup d’œil',
        body: ['Chaque ouverture de boutique s’accompagne d’une campagne : affiches, bâche d’annonce, roll-ups en magasin et publications sur les réseaux sociaux. Partout, les mêmes repères : le checkmark, les motifs et le vert. Une affiche ou une publication se reconnaît au premier coup d’œil, avant même de lire le nom de la marque.'],
        blocks: [
          f('66cfa46809a2e92ab3cef7b471048703', 'Trois affiches irestore'),
          f('4f5ba552a4bd30a065a06f1d1887c063', 'Bâche d’ouverture irestore'),
          f('7941d9d090d5fd2d0519b841896eeb26', 'Trois roll-ups irestore « Smartphone reconditionné en France »'),
          f('36f3416042ae498e52d7fafd6045aa16', 'Publications irestore sur les réseaux sociaux'),
        ],
      },
      {
        id: 'points-de-vente', label: 'Points de vente', title: 'Les mêmes repères, d’un lieu à l’autre',
        body: [
          'Deux boutiques et un kiosque en centre commercial, un même objectif : que le client se sente chez irestore, quel que soit le lieu où il se rend. Façades, comptoirs et mobilier reprennent partout la grammaire de la marque, du checkmark aux motifs. Ce n’est plus un magasin qu’il choisit, c’est une marque.',
          'Aujourd’hui, irestore a une image aussi précise et fiable que son travail, et une identité où chaque nouveau point de vente s’intègre sans rien réinventer. Merci à toute l’équipe d’irestore pour sa confiance tout au long du projet.',
        ],
        blocks: [
          f('afbaae17957a7aa6e45864fa1fc794f0', 'Boutique irestore de La Baule'),
          f('90879149045afa4d815af1f9cb5d6512', 'Façade d’une boutique irestore'),
          f('491683bf37add5b565bbfa029aad3c90', 'Kiosque irestore en centre commercial'),
        ],
      },
    ],
  },
  'cercle-jules-ferry': {
    credits: 'Client : Cercle Jules Ferry. Direction artistique et design : SMH STUDIO.',
    chapters: [
      {
        id: 'contexte', label: 'Contexte', title: 'Une identité construite autour du cercle',
        body: ['Dans le cadre de la redéfinition visuelle du Cercle Jules Ferry (CJF), nous avons imaginé une identité plus cohérente, ancrée dans la géométrie et la symbolique du cercle. Ce choix n’est pas anodin : le cercle, élément central du nouvel écusson, incarne l’unité, la solidarité et la cohésion, des valeurs fondatrices du club.'],
        blocks: [
          { kind: 'trio', imgs: [i('39a0e7b73bdd66148591454deffa0eb5', 'Maillot blanc du Cercle Jules Ferry avec le nouvel écusson'), i('582df688949c34e9f44223d0af2c497b', 'Écusson du Cercle Jules Ferry, avant et après'), i('dcee967d0b852c557ef1ed65858dbac6', 'Nouvel écusson du Cercle Jules Ferry')] },
        ],
      },
      {
        id: 'ecusson', label: 'Écusson', title: 'Des formes pures et équilibrées',
        body: [
          'L’écusson a été entièrement reconstruit autour de formes pures et équilibrées pour refléter une image forte et identifiable. Ce travail graphique s’aligne parfaitement avec le nom même du club, Cercle Jules Ferry, en exploitant ce lien visuel évident pour créer du sens.',
          'Cette identité se prolonge sur les nouveaux maillots officiels du club, dans un design textile sobre et élégant, pensé pour renforcer sa visibilité sur le terrain et en dehors.',
        ],
        blocks: [f('094d03ab36aa44a0629db058e772d588', 'Présentation du maillot rouge du Cercle Jules Ferry devant l’écusson du club')],
      },
      {
        id: 'partenariat', label: 'Partenariat', title: 'Aux côtés du club',
        body: [
          'Ce projet marque aussi le début d’une collaboration humaine et locale : Nour SMAHI devient sponsor officiel du CJF. Son logo figure désormais sur les tenues du club, matérialisant un engagement concret aux côtés d’une structure sportive ancrée dans son territoire.',
          'Au-delà du design, ce partenariat reflète notre volonté de soutenir les initiatives locales en apportant une direction artistique forte et cohérente.',
        ],
        blocks: [f('1736b99ffd30f02f1ded447f5b4175f9', 'Écusson des 50 ans du Cercle Jules Ferry')],
      },
    ],
  },
  kilira: {
    credits: 'Client : Kilira. Direction artistique et design : SMH STUDIO.',
    chapters: [
      {
        id: 'contexte', label: 'Contexte', title: 'Des livres qui changent de mains',
        body: [
          'Kilira est une marque spécialisée dans la vente de livres d’occasion. L’objectif de ce projet était de développer une identité visuelle complète, à la fois accessible, structurée et fidèle aux valeurs de transmission portées par la marque.',
          'Le logotype, au cœur du système graphique, repose sur une composition typographique singulière. Sa construction en deux entités lui confère équilibre, rythme et personnalité, tout en affirmant un positionnement chaleureux et identifiable.',
        ],
        blocks: [f('fb5905852a2aeae0a9cce1269f5d1fef', 'Affiche Kilira tenue à la main devant un rideau bleu nuit')],
      },
      {
        id: 'direction-graphique', label: 'Direction graphique', title: 'Structure et mouvement',
        body: [
          'Nous avons choisi une direction graphique affirmée, mettant en valeur l’équilibre entre rigueur et spontanéité. L’identité de Kilira se construit dans la tension entre structure et mouvement, pour refléter la nature vivante, accessible et évolutive du livre d’occasion.',
          'Cette approche traduit une volonté de créer du lien : entre passé et présent, entre lecteur et objet. Chaque élément visuel vise à servir cette idée d’attachement, de réutilisation, de valeur culturelle préservée à travers une esthétique sobre, mais profondément habitée.',
        ],
        blocks: [
          { kind: 'trio', imgs: [i('6b7bd89b064cb8620a4e2d334346058a', 'Coussin bleu au monogramme Kilira'), i('bbd15181086cebb4683d0ab3941b1288', 'Marque-pages Kilira sur fond bleu'), i('0b78c8ffef79a41e63976972a46f0580', 'Papeterie Kilira : enveloppe, pochette et cartes')] },
        ],
      },
    ],
  },
};

export const nextSection = {
  label: 'À suivre',
  allLabel: 'Tous les projets',
  contactTitle: 'Un projet en tête ?',
  contactText: 'Phrase de contact provisoire, à rédiger avec Nour.',
  contactCta: 'Envoyer un message',
};
