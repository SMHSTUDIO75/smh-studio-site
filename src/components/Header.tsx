'use client';
import { useEffect, useRef, useState } from 'react';
import { mainNav } from '@/content/site';
import { Link, useNav } from '@/lib/router';
import { useParisTime } from '@/lib/useParisTime';
import { ArrowLeft, Dots } from './Icons';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';
import { WidgetsPanel } from './WidgetsPanel';
import s from './Header.module.css';

export function Header() {
  const { route } = useNav();
  const { time, offset } = useParisTime();
  const [menu, setMenu] = useState(false);
  const [pill, setPill] = useState(false);
  const [widgets, setWidgets] = useState(false);
  const pillRef = useRef<HTMLDivElement>(null);
  const isHome = route.key === 'home';
  const isProject = route.key === 'project';
  const current = (href: string) => (route.path === href ? 'page' : undefined);

  // Fermer les menus au changement de page.
  useEffect(() => { setMenu(false); setPill(false); setWidgets(false); }, [route.path]);
  // Fermer la pilule au clic extérieur ou sur Échap.
  useEffect(() => {
    if (!pill) return;
    const out = (e: PointerEvent) => { if (!pillRef.current?.contains(e.target as Node)) setPill(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setPill(false); };
    document.addEventListener('pointerdown', out);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', out); document.removeEventListener('keydown', esc); };
  }, [pill]);

  return (
    <>
      <header className={s.header}>
        {/* Mobile : page projet = carré noir de retour seul (décision validée). */}
        {isProject ? (
          <Link href="/work/" className={`${s.back} ${s.mOnly}`} aria-label="Retour aux projets"><ArrowLeft /></Link>
        ) : (
          <div className={s.mOnly}>
            <Link href="/" aria-label="SMH STUDIO, accueil" className={s.mLogo}><Logo width={59} /></Link>
            <div className={s.mActions}>
              <button type="button" className={`${s.glass} ${s.menuBtn} t-over`} aria-expanded={menu} aria-controls="menu-mobile" onClick={() => setMenu(true)}>Menu</button>
              <button type="button" className={`${s.glass} ${s.sq}`} aria-label="Afficher les widgets" aria-expanded={widgets} onClick={() => setWidgets(true)}><Dots /></button>
            </div>
          </div>
        )}

        {/* Tablette et desktop */}
        <div className={s.dOnly}>
          {isHome ? (
            <>
              <div className={s.homeLogo}><Link href="/" aria-label="SMH STUDIO, accueil"><Logo /></Link></div>
              <nav aria-label="Navigation principale" className={s.nav}>
                {mainNav.map((n) => <Link key={n.href} href={n.href} className="t-over" aria-current={current(n.href)}>{n.label}</Link>)}
              </nav>
            </>
          ) : (
            <div ref={pillRef} className={s.pill} data-open={pill} data-wide={route.key === 'work' || isProject}>
              <div className={s.pillBar}>
                <Link href="/" aria-label="SMH STUDIO, accueil" className={s.pillLogo}><Logo /></Link>
                {isProject && (
                  <span className={`${s.crumb} t-over`}>
                    <Link href="/work/">Work</Link>
                    <span className={s.crumbName}>{route.label}</span>
                  </span>
                )}
                <button type="button" className={s.pillToggle} aria-expanded={pill} aria-controls="menu-pilule" onClick={() => setPill((v) => !v)}>
                  {!isProject && <span className={`${s.pillLabel} t-over`}>{route.label}</span>}
                  <span className={s.pillDot} aria-hidden="true" />
                  <span className="sr-only">{pill ? 'Fermer le menu' : 'Ouvrir le menu'}</span>
                </button>
              </div>
              <nav id="menu-pilule" aria-label="Navigation principale" className={s.pillMenu}>
                <ul>
                  {[{ label: 'Accueil', href: '/' }, ...mainNav].map((n) => (
                    <li key={n.href}><Link href={n.href} className="t-over" aria-current={current(n.href)} tabIndex={pill ? 0 : -1}>{n.label}</Link></li>
                  ))}
                </ul>
              </nav>
            </div>
          )}
          <button type="button" className={s.widgetsBtn} aria-label="Afficher les widgets" aria-expanded={widgets} onClick={() => setWidgets(true)}>
            <span className={`${s.widgetsTime} t-over`}>{time} {offset}</span>
            <span className={s.widgetsIcon}><Dots /></span>
          </button>
        </div>
      </header>
      <MobileMenu open={menu} onClose={() => setMenu(false)} />
      <WidgetsPanel open={widgets} onClose={() => setWidgets(false)} />
    </>
  );
}
