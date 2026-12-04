'use client';
import { legalNav, site } from '@/content/site';
import { media } from '@/lib/media';
import { Link, useNav } from '@/lib/router';
import { CopyEmail } from './CopyEmail';
import { MiniCard } from './MiniCard';
import { profil } from '@/content/profil';
import s from './Footer.module.css';

/** Carte studio : photo de Paris, « Dites bonjour », email à copier. */
export function StudioCard({ className }: { className?: string }) {
  return (
    <div className={`${s.cardBase} ${className ?? ''}`} data-reveal="pop">
      <img src={media(site.footerImage.id)} alt={site.footerImage.alt} loading="lazy" decoding="async" />
      <div className={s.cardIn} data-reveal-text>
        <div className={s.cardText}>
          <span className="t-over c-meta">Dites bonjour</span>
          <a href={`mailto:${site.email}`} className="t-over">{site.email}</a>
        </div>
        <CopyEmail className={s.copy} />
      </div>
    </div>
  );
}

export function Footer() {
  const { route } = useNav();
  // Pas de pied de page sur Work, les pages projet et la 404 (comme Koto).
  if (route.key === 'work' || route.key === 'project' || route.key === 'not-found') return null;
  return (
    <footer className={s.footer} data-page={route.key}>
      {route.key === 'profil' ? (
        <MiniCard className={s.widget} href="/work/" img={profil.widget.img} bg="#ffffff" title={profil.widget.title} text={profil.widget.text} meta={profil.widget.meta} />
      ) : (
        <StudioCard className={s.card} />
      )}
      <div className={`${s.legal} grid t-small`}>
        <p className={s.copyright}>{site.copyright}</p>
        <div className={s.links}>
          {legalNav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
          <span className={s.dot} aria-hidden="true" />
        </div>
      </div>
    </footer>
  );
}
