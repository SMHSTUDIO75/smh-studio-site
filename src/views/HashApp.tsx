'use client';
// Aperçu « artifact » : une seule page, la vue est choisie d'après l'ancre (#work, #projet-kilira…).
import { confidentialite, mentions } from '@/content/legal';
import { useNav } from '@/lib/router';
import { ContactView } from './ContactView';
import { HomeView } from './HomeView';
import { LegalView } from './LegalView';
import { NotFoundView } from './NotFoundView';
import { ProfilView } from './ProfilView';
import { ProjectView } from './ProjectView';
import { ServicesView } from './ServicesView';
import { WorkView } from './WorkView';

export function HashApp() {
  const { route } = useNav();
  switch (route.key) {
    case 'home': return <HomeView />;
    case 'work': return <WorkView />;
    case 'project': return <ProjectView key={route.slug} slug={route.slug!} />;
    case 'profil': return <ProfilView />;
    case 'services': return <ServicesView />;
    case 'contact': return <ContactView />;
    case 'mentions-legales': return <LegalView key="ml" page={mentions} />;
    case 'confidentialite': return <LegalView key="cf" page={confidentialite} />;
    default: return <NotFoundView />;
  }
}
