'use client';
import { legalNav, mainNav, site } from '@/content/site';
import { Link, useNav } from '@/lib/router';
import { useDialog } from '@/lib/useDialog';
import { Logo } from './Logo';
import s from './MobileMenu.module.css';

/** Menu plein écran mobile (version socle ; animation des liens à l'étape 2, planche NavMobile). */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useDialog<HTMLDivElement>(open, onClose);
  const { route } = useNav();
  return (
    <div ref={ref} id="menu-mobile" className={s.root} data-open={open} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open} inert={!open}>
      <div className={s.top}>
        <Link href="/" aria-label="SMH STUDIO, accueil" onClick={onClose}><Logo width={59} /></Link>
        <button type="button" className={`${s.close} t-over`} onClick={onClose}>Fermer</button>
      </div>
      <ul className={s.list}>
        {[{ label: 'Accueil', href: '/' }, ...mainNav].map((n) => (
          <li key={n.href}><Link href={n.href} className="t-hero" aria-current={route.path === n.href ? 'page' : undefined}>{n.label}</Link></li>
        ))}
      </ul>
      <div className={s.foot}>
        <a href={`mailto:${site.email}`} className="t-over">{site.email}</a>
        <div style={{ display: 'flex', gap: '1rem' }}>
          {legalNav.map((n) => <Link key={n.href} href={n.href} className="t-small c-3">{n.label}</Link>)}
        </div>
      </div>
    </div>
  );
}
