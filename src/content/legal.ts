// Pages légales (planches MentionsLegales*, Confidentialite*). Les [À FOURNIR] restent visibles tant que Nour ne les a pas donnés.
import { site } from './site';

export type Rich = string | { text: string; href: string };
export type Para = Rich[];
export type LegalSection = { id: string; label: string; body: Para[]; list?: Para[]; after?: Para[] };
export type LegalPage = { title: string; subtitle: string; introTitle: string; intro: Para; sections: LegalSection[] };

export const mentions: LegalPage = {
  title: 'Mentions légales',
  subtitle: 'SMH STUDIO',
  introTitle: 'Informations légales',
  intro: ['Conformément à la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l’économie numérique, voici les informations sur l’éditeur et l’hébergeur du site smhstudio.fr.'],
  sections: [
    {
      id: 'editeur', label: 'Éditeur',
      body: [['Le site smhstudio.fr est édité par Nour SMAHI, entrepreneur individuel (EI), sous le nom commercial SMH STUDIO.']],
      list: [['SIRET : [À FOURNIR]'], ['Localisation : Paris, France'], ['Email : ', { text: site.email, href: `mailto:${site.email}` }], ['Téléphone : +33 6 68 81 58 56']],
    },
    { id: 'publication', label: 'Publication', body: [['Directeur de la publication : Nour SMAHI.']] },
    {
      id: 'hebergement', label: 'Hébergement',
      body: [['Le site est hébergé par Netlify, Inc.']],
      list: [['Adresse : 101 2nd Street, Suite 575, San Francisco, CA 94105, États-Unis'], ['Téléphone : [À FOURNIR]'], ['Site : netlify.com']],
    },
    {
      id: 'propriete', label: 'Propriété intellectuelle',
      body: [
        ['Les textes, visuels, logos et mises en page de ce site sont protégés par le droit d’auteur. Toute reproduction, même partielle, demande une autorisation écrite préalable.'],
        ['Les marques et logos des clients présentés restent la propriété de leurs titulaires.'],
      ],
    },
    {
      id: 'donnees', label: 'Données personnelles',
      body: [
        ['Les informations envoyées par le formulaire de contact servent uniquement à te répondre. Le détail figure dans la ', { text: 'politique de confidentialité', href: '/confidentialite/' }, '.'],
        ['Mentions mises à jour le [À FOURNIR : date de mise en ligne].'],
      ],
    },
  ],
};

const mail = { text: site.email, href: `mailto:${site.email}` };
export const confidentialite: LegalPage = {
  title: 'Confidentialité',
  subtitle: 'SMH STUDIO',
  introTitle: 'Politique de confidentialité',
  intro: ['Cette page explique quelles données sont collectées sur smhstudio.fr, à quoi elles servent, combien de temps elles sont gardées et comment exercer tes droits. Le site en collecte très peu : seulement ce que tu envoies par le formulaire de contact.'],
  sections: [
    { id: 'responsable', label: 'Responsable du traitement', body: [['Nour SMAHI, entrepreneur individuel (EI) exerçant sous le nom SMH STUDIO, Paris, France. Contact : ', mail, '.']] },
    {
      id: 'donnees', label: 'Données collectées',
      body: [['Par le formulaire de contact :']],
      list: [['ton nom ;'], ['ton adresse email ;'], ['le type de projet, si tu le précises ;'], ['ton message.']],
      after: [['Si tu écris directement par email ou par téléphone, seules les informations que tu choisis de transmettre sont utilisées.']],
    },
    {
      id: 'finalite', label: 'Finalité et base légale',
      body: [
        ['Ces données servent uniquement à répondre à ta demande et, si besoin, à préparer une proposition. Elles ne sont ni vendues ni cédées.'],
        ['Base légale : les mesures précontractuelles prises à ta demande (article 6.1.b du RGPD).'],
      ],
    },
    {
      id: 'destinataires', label: 'Destinataires',
      body: [['Nour SMAHI est le seul à lire tes messages. Ils transitent par les prestataires techniques du site et de la messagerie :']],
      list: [['Netlify, hébergement du site et réception du formulaire [À CONFIRMER] ;'], ['Google, messagerie Gmail.']],
      after: [['Ces prestataires peuvent traiter des données hors de l’Union européenne, dans le cadre des garanties prévues par le RGPD.']],
    },
    { id: 'conservation', label: 'Durée de conservation', body: [['Tes données sont conservées trois ans après le dernier échange, puis supprimées. Si ta demande devient un projet, les documents liés au contrat sont gardés le temps imposé par les obligations légales et comptables.']] },
    { id: 'cookies', label: 'Cookies', body: [['[À VALIDER] Le site ne dépose aucun cookie publicitaire ni de mesure d’audience. Les vidéos sont lues via Vimeo, configuré sans suivi. Si un outil de mesure est ajouté, cette page sera mise à jour et ton accord sera demandé quand la loi l’exige.']] },
    {
      id: 'droits', label: 'Tes droits',
      body: [['Tu peux demander à tout moment :']],
      list: [['l’accès à tes données ;'], ['leur rectification ;'], ['leur effacement ;'], ['la limitation ou l’opposition à leur traitement ;'], ['leur portabilité.']],
      after: [['Pour exercer ces droits, écris à ', mail, '. Une réponse t’est apportée sous un mois.'], ['Si tu estimes que tes droits ne sont pas respectés, tu peux adresser une réclamation à la CNIL (cnil.fr).']],
    },
    { id: 'contact', label: 'Contact', body: [['Une question sur cette politique ? Écris à ', mail, '.'], ['Politique mise à jour le [À FOURNIR : date de mise en ligne].']] },
  ],
};
