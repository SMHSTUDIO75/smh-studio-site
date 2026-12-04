'use client';
// Aperçu « artifact » : une seule page, la vue est choisie d'après l'ancre (#work, #projet-kilira…).
import { useNav } from '@/lib/router';
import { HomeView } from './HomeView';
import { Placeholder } from './Placeholder';

export function HashApp() {
  const { route } = useNav();
  switch (route.key) {
    case 'home': return <HomeView />;
    default: return <Placeholder title={route.label} />;
  }
}
