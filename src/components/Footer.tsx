'use client';
import { legalNav, site } from '@/content/site';
import { media } from '@/lib/media';
import { Link, useNav } from '@/lib/router';
import { useState } from 'react';
import { Check, Copy } from './Icons';
import { MiniCard } from './MiniCard';
import { profil } from '@/content/profil';
import s from './Footer.module.css';

/** Carte studio (code de référence fourni) : toute la carte est un bouton qui copie l'email ;
 *  « Dites bonjour » devient « Copié » pendant 2 s. Le presse-papiers peut être refusé (cadre de l'aperçu) : on l'indique. */
export function StudioCard({ className }: { className?: string }) {
  const [state, setState] = useState<'idle' | 'ok' | 'ko'>('idle');
  const copy = async () => {
    try { await navigator.clipboard.writeText(site.email); setState('ok'); }
    catch { setState('ko'); }
    window.setTimeout(() => setState('idle'), 2000);
  };
  return (
    <button type="button" className={`${s.cardBase} ${className ?? ''}`} data-reveal="pop" onClick={copy} aria-label={`Copier l’email ${site.email}`}>
      <img src={media(site.footerImage.id)} alt="" loading="lazy" decoding="async" />
      <span className={s.cardIn}>
        <span className={s.cardText} data-reveal-text>
          <span className="t-over c-meta" aria-live="polite">{state === 'ok' ? 'Copié' : state === 'ko' ? 'Copie impossible' : 'Dites bonjour'}</span>
          <span className="t-over">{site.email}</span>
        </span>
        <span className={s.copy} data-reveal-text aria-hidden="true">{state === 'ok' ? <Check /> : <Copy />}</span>
      </span>
    </button>
  );
}

export function Footer() {
  const { route } = useNav();
  // Pas de pied de page sur Work, les pages projet et la 404 (comme Koto).
  if (route.key === 'work' || route.key === 'project' || route.key === 'not-found') return null;
  return (
    <footer className={s.footer} data-page={route.key}>
      {route.key === 'profil' ? (
        <div className={s.widget} data-pop-box>
          <MiniCard pop href="/work/" img={profil.widget.img} bg="#ffffff" title={profil.widget.title} text={profil.widget.text} meta={profil.widget.meta} />
        </div>
      ) : (
        <div className={s.card} data-pop-box><StudioCard className={s.cardFill} /></div>
      )}
      <div className={`${s.legal} grid t-small`}>
        <p className={s.copyright}>{site.copyright}</p>
        <div className={s.links}>
          {legalNav.map((n) => <Link key={n.href} href={n.href} className="u-link">{n.label}</Link>)}
          <span className={s.dot} aria-hidden="true" />
        </div>
      </div>
    </footer>
  );
}
