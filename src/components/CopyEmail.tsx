'use client';
import { useState } from 'react';
import { site } from '@/content/site';
import { Check, Copy } from './Icons';

/** Bouton « Copier l'email ». Le presse-papiers peut être refusé (cadre de l'aperçu) : on l'indique. */
export function CopyEmail({ className }: { className?: string }) {
  const [state, setState] = useState<'idle' | 'ok' | 'ko'>('idle');
  const copy = async () => {
    try { await navigator.clipboard.writeText(site.email); setState('ok'); }
    catch { setState('ko'); }
    window.setTimeout(() => setState('idle'), 2000);
  };
  return (
    <button type="button" className={className} onClick={copy} aria-label={state === 'ok' ? 'Email copié' : 'Copier l’email'} title={state === 'ko' ? 'Copie impossible ici, sélectionne l’adresse' : undefined}>
      {state === 'ok' ? <Check /> : <Copy />}
      <span className="sr-only" aria-live="polite">{state === 'ok' ? 'Email copié' : state === 'ko' ? 'Copie impossible' : ''}</span>
    </button>
  );
}
