'use client';
import { legalNav, mainNav, site } from '@/content/site';
import { Link, useNav } from '@/lib/router';
import { useDialog } from '@/lib/useDialog';
import s from './MobileMenu.module.css';

/** Menu mobile (prototype NavMobile) : voile flou sous l'en-tête, liens qui descendent en fondu. */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useDialog<HTMLDivElement>(open, onClose);
  const { route } = useNav();
  return (
    <div ref={ref} id="menu-mobile" className={s.root} data-open={open} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open} inert={!open}>
      <nav aria-label="Menu" className={s.pages}>
        <h2 className="t-over">Explorer</h2>
        <div className={s.links}>
          {mainNav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={route.path === n.href ? 'page' : undefined} onClick={onClose}>{n.label}</Link>
          ))}
        </div>
      </nav>
      <div className={s.soc}>
        <h2 className="t-over">Réseaux</h2>
        <ul>
          {site.socials.map((x) => <li key={x.label}><a href={x.href} className="t-over" title="Lien à fournir" onClick={(e) => e.preventDefault()}>{x.label}</a></li>)}
        </ul>
      </div>
      <div className={s.legal}>
        {legalNav.map((n) => <Link key={n.href} href={n.href} onClick={onClose}>{n.label}</Link>)}
      </div>
      <div className={s.copy}><span>{site.copyright}</span><span className={s.copyDot} aria-hidden="true" /></div>
    </div>
  );
}
