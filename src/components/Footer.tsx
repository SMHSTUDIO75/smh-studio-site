'use client';
import { legalNav, site } from '@/content/site';
import { Link, useNav } from '@/lib/router';
import { ContactWidget } from './ContactWidget';
import { MiniCard } from './MiniCard';
import { profil } from '@/content/profil';
import s from './Footer.module.css';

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
        <ContactWidget className={s.card} />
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
