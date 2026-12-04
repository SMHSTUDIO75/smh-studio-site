// Page Contact et états du formulaire (planches Contact*, ContactErreur*, ContactEnvoye*).
import { site } from './site';

export const contact = {
  title: 'Un projet en tête ?',
  subtitle: 'Parlons-en.',
  formRow: { title: 'Nouveau projet', sub: 'Formulaire' },
  directRow: { title: 'Contact direct', sub: 'Email et téléphone' },
  socialRow: { title: 'Réseaux' },
  fields: {
    name: { label: 'Nom', placeholder: 'Nom' },
    email: { label: 'Email', placeholder: 'Ton mail' },
    type: { label: 'Type de projet', optional: 'Facultatif', placeholder: 'Choisir', options: ['Créer une marque', 'Faire évoluer une marque', 'Site web', 'Supports imprimés', 'Réseaux sociaux', 'Lancement ou campagne', 'Autre'] },
    message: { label: 'Message', placeholder: 'Parle-moi de ton projet.' },
  },
  submit: 'Envoyer',
  sending: 'Envoi…',
  privacy: 'Tes informations servent uniquement à te répondre.',
  privacyLink: 'Politique de confidentialité',
  errors: {
    name: 'Indique ton nom.',
    email: 'Cette adresse semble incomplète. Exemple : nom@domaine.fr',
    message: 'Dis-moi quelques mots sur ton projet.',
  },
  sent: { title: 'Message envoyé.', text: 'Merci, ton message est bien arrivé. Je te réponds personnellement, très vite.', projects: 'Voir les projets', again: 'Nouveau message' },
  failure: `L’envoi n’a pas abouti. Réessaie, ou écris-moi directement à ${site.email}.`,
  // Prototype : aucun service n'est branché. Ces deux mentions le disent à l'écran.
  simNote: 'Prototype : le formulaire est simulé, aucun message n’est envoyé.',
  simFail: 'Simuler un échec d’envoi',
};
