'use client';
// Aperçu « artifact » : une seule page, la vue est choisie d'après l'ancre (#work, #projet-kilira…).
import { useNav } from '@/lib/router';
import { HomeView } from './HomeView';
import { Placeholder } from './Placeholder';
import { ProjectView } from './ProjectView';
import { WorkView } from './WorkView';

export function HashApp() {
  const { route } = useNav();
  switch (route.key) {
    case 'home': return <HomeView />;
    case 'work': return <WorkView />;
    case 'project': return <ProjectView key={route.slug} slug={route.slug!} />;
    default: return <Placeholder title={route.label} />;
  }
}
