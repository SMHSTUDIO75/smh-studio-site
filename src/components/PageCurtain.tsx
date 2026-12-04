'use client';
// Rideau d'arrivée sur une page : à la première visite de chaque page dans la session (sessionStorage),
// un panneau noir portant le nom de la page se retire vers le haut. Ensuite : simple fondu du contenu.
// Désactivé si « réduire les animations » est actif.
import { useEffect, useState } from 'react';
import { useNav } from '@/lib/router';
import s from './PageCurtain.module.css';

type Mode = 'idle' | 'curtain' | 'fade';

export function PageCurtain() {
  const { route } = useNav();
  const [mode, setMode] = useState<Mode>('idle');
  const [label, setLabel] = useState('');
  const [n, setN] = useState(0);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const key = `smh-seen:${route.path}`;
    let seen = false;
    try { seen = sessionStorage.getItem(key) === '1'; sessionStorage.setItem(key, '1'); } catch { /* stockage refusé : rideau à chaque fois */ }
    // Ouverture d'un projet : sa propre transition (ProjectTransition) remplace le rideau.
    if (document.documentElement.dataset.ptx) { setMode('idle'); return; }
    setLabel(route.key === 'home' ? 'SMH STUDIO' : route.label);
    setMode(seen ? 'fade' : 'curtain');
    setN((v) => v + 1);
    const t = window.setTimeout(() => setMode('idle'), seen ? 400 : 1500);
    return () => window.clearTimeout(t);
  }, [route.path, route.key, route.label]);

  useEffect(() => {
    document.documentElement.dataset.pageFade = mode === 'fade' ? 'on' : 'off';
  }, [mode, n]);

  if (mode !== 'curtain') return null;
  return (
    <div key={n} className={s.curtain} aria-hidden="true">
      <p className={`${s.label} t-sec`}><span>{label}</span></p>
    </div>
  );
}
