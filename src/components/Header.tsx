'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { mainNav, site } from '@/content/site';
import { menuHints } from '@/content/widgets';
import { Link, useNav } from '@/lib/router';
import { useVisitorTime } from '@/lib/useVisitorTime';
import { ArrowLeft, Dots, DotsOpen } from './Icons';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';
import { WidgetsPanel } from './WidgetsPanel';
import s from './Header.module.css';

/**
 * En-tête (prototypes NavDesktop / NavTablette / NavMobile, relevé Koto).
 * Accueil : logo agrandi + liens en ligne ; passé le tiers de l'écran, la barre se remplit,
 * le logo revient à 1, l'intitulé de page glisse et les liens sortent vers la gauche.
 * Autres pages : barre déjà « défilée ». Le menu s'ouvre sous la barre, avec un voile flou.
 */
export function Header() {
  const { route } = useNav();
  // Bouton des widgets : heure du visiteur, où qu'il soit (widgets-panel.html). Le panneau garde l'heure de Paris.
  const { time, offset } = useVisitorTime();
  // Le fond flou du bouton suit sa largeur (l'heure du visiteur varie : « UTC-5 », « UTC+5:30 »…).
  const wRef = useRef<HTMLDivElement>(null);
  const wbgRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const w = wRef.current, bg = wbgRef.current;
    if (!w || !bg) return;
    const fit = () => bg.style.setProperty('--wbw', `${w.getBoundingClientRect().width}px`);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(w);
    return () => ro.disconnect();
  }, []);
  const [menu, setMenu] = useState(false);
  const [widgets, setWidgets] = useState(false);
  const [touched, setTouched] = useState(false);
  const [past, setPast] = useState(false);
  // four-dots-button.html : à l'ouverture, l'heure disparaît tout de suite (carré de 40 px) ;
  // à la fermeture, elle revient 300 ms plus tard, le temps que le panneau se ferme.
  const [withTime, setWithTime] = useState(true);
  useEffect(() => {
    if (widgets) { setWithTime(false); return; }
    const t = window.setTimeout(() => setWithTime(true), 300);
    return () => window.clearTimeout(t);
  }, [widgets]);
  const isHome = route.key === 'home';
  const isProject = route.key === 'project';
  const scrolled = !isHome || past;
  const current = (href: string) => (route.path === href ? 'page' : undefined);

  // Changement de page : menu et widgets se ferment d'un coup, sans animation de sortie (data-jump coupe les transitions
  // de l'en-tête le temps d'une image ; touched=false évite l'animation de fermeture du panneau widgets).
  const [jump, setJump] = useState(false);
  useEffect(() => {
    setMenu(false); setWidgets(false); setTouched(false); setJump(true);
    let r2 = 0;
    const r1 = requestAnimationFrame(() => { r2 = requestAnimationFrame(() => setJump(false)); });
    return () => { cancelAnimationFrame(r1); cancelAnimationFrame(r2); };
  }, [route.path]);

  // Accueil : état « défilé » au tiers de la hauteur d'écran (script du prototype).
  useEffect(() => {
    if (!isHome) return;
    const on = () => {
      const p = window.scrollY >= window.innerHeight / 3;
      setPast(p);
      if (!p) setMenu(false);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, [isHome]);

  // Menu desktop : Échap et clic extérieur (le voile) le ferment.
  useEffect(() => {
    if (!menu) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false); };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [menu]);

  const toggleMenu = () => { setMenu((v) => !v); setWidgets(false); };
  const toggleWidgets = () => { setWidgets((v) => !v); setTouched(true); setMenu(false); };
  const closeWidgets = useCallback(() => setWidgets(false), []);
  const closeMenu = useCallback(() => setMenu(false), []);

  return (
    <>
      <header
        className={s.header}
        data-scrolled={scrolled}
        data-menu={menu}
        data-w={widgets}
        data-wout={!widgets && touched}
        data-wide={route.key === 'work' || isProject}
        data-home={isHome}
        data-jump={jump || undefined}
      >
        {/* Mobile : page projet = carré noir de retour seul (décision validée). */}
        {isProject ? (
          <Link href="/work/" className={`${s.back} ${s.mOnly}`} aria-label="Retour aux projets"><ArrowLeft /></Link>
        ) : (
          <div className={s.mOnly}>
            <Link href="/" aria-label="SMH STUDIO, accueil" className={s.mLogo}><Logo width={59} /></Link>
            <div className={s.mActions}>
              <button type="button" className={`${s.mBtn} ${s.menuBtn}`} aria-expanded={menu} aria-controls="menu-mobile" onClick={toggleMenu}>
                <span className="t-over">{menu ? 'Fermer' : 'Menu'}</span>
              </button>
              <button type="button" className={`${s.mBtn} ${s.sq}`} data-on={widgets} aria-label={widgets ? 'Masquer les widgets' : 'Afficher les widgets'} aria-expanded={widgets} onClick={toggleWidgets}>
                {widgets ? <DotsOpen /> : <Dots />}
              </button>
            </div>
          </div>
        )}

        {/* Tablette et desktop */}
        <div className={s.dOnly}>
          <button type="button" className={s.veil} aria-label="Fermer le menu" tabIndex={-1} onClick={closeMenu} />
          <div className={s.bar}>
            <div className={s.barIn}>
              <div className={s.bg} />
              <div className={s.row}>
                <div className={s.logo}><Link href="/" aria-label="SMH STUDIO, accueil"><Logo /></Link></div>
                <div className={s.lw}>
                  {isProject ? (
                    <span className={`${s.label} ${s.crumb}`}>
                      <Link href="/work/" className="t-over">Work</Link>
                      <span className={`${s.crumbName} t-over`}>{route.label}</span>
                    </span>
                  ) : (
                    <span className={s.label}><span className="t-over">{route.label}</span></span>
                  )}
                  <span className={s.dotBox} aria-hidden="true"><span className={s.dot} /><span className={s.line} /></span>
                </div>
                <button type="button" className={s.toggle} aria-label={menu ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={menu} aria-controls="menu-barre" onClick={toggleMenu} tabIndex={scrolled ? 0 : -1} />
              </div>
              <div className={s.menu}>
                <div>
                  <div className={s.mList} id="menu-barre" aria-hidden={!menu} inert={!menu}>
                    <nav aria-label="Menu" className={s.mLinks}>
                      {mainNav.map((n) => (
                        <Link key={n.href} href={n.href} className={s.ml} aria-current={current(n.href)}>
                          <span className={s.mli}>
                            <span className={s.pill}><span className={s.fill} /></span>
                            <span className={s.roll}>
                              <span className={s.r1}>{n.label}</span>
                              <span className={s.r2} aria-hidden="true">{menuHints[n.href]}</span>
                            </span>
                            {current(n.href) && <span className={s.cur} aria-hidden="true" />}
                          </span>
                        </Link>
                      ))}
                    </nav>
                    <div className={s.soc}>
                      <div className={s.socIn}>
                        <h2>Réseaux</h2>
                        <ul>
                          {site.socials.map((x) => <li key={x.label}><a href={x.href} title="Lien à fournir" onClick={(e) => e.preventDefault()}>{x.label}</a></li>)}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {isHome && (
            <nav aria-label="Navigation principale" className={s.nav} inert={scrolled || menu}>
              <div className={s.navIn}>
                {mainNav.map((n) => <Link key={n.href} href={n.href} className="t-over" aria-current={current(n.href)}>{n.label}</Link>)}
              </div>
            </nav>
          )}

          <div ref={wRef} className={s.w}>
            <button type="button" className={s.wb} aria-label={widgets ? 'Masquer les widgets' : 'Afficher les widgets'} aria-expanded={widgets} onClick={toggleWidgets}>
              {withTime && <span className={`${s.clock} t-over`}>{time} {offset}</span>}
              <span className={s.ico}>{widgets ? <DotsOpen /> : <Dots />}</span>
            </button>
          </div>
          <div ref={wbgRef} className={s.wbg} aria-hidden="true" />
        </div>
      </header>
      <MobileMenu open={menu} onClose={closeMenu} />
      <WidgetsPanel open={widgets} closing={!widgets && touched} onClose={closeWidgets} />
    </>
  );
}
