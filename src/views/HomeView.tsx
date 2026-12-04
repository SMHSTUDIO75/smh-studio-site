'use client';
import { useEffect, useRef, useState } from 'react';
import { home } from '@/content/home';
import { projectBySlug, type Project } from '@/content/projects';
import { site } from '@/content/site';
import { AutoVideo } from '@/components/AutoVideo';
import { ArrowUpRight, Play, VideoToggle } from '@/components/Icons';
import { ShowreelPlayer } from '@/components/ShowreelPlayer';
import { media } from '@/lib/media';
import { initGsap, ScrollTrigger, SplitText } from '@/lib/motion';
import { Link } from '@/lib/router';
import { projectPath } from '@/lib/routes';
import s from './Home.module.css';

const selection = home.selection.slugs.map((slug) => projectBySlug(slug)!) as Project[];

export function HomeView() {
  const [paused, setPaused] = useState(false);
  const [player, setPlayer] = useState(false);
  const [active, setActive] = useState(0);
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  const wrap = useRef<HTMLDivElement>(null);
  const selRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const [morph, setMorph] = useState(false);

  // Hero (code de référence fourni). Au chargement : la vidéo sort du noir (1,5 s) et le titre arrive à 0,5 s (CSS).
  // Au scroll, sur exactement un écran, collé 1:1 : le titre s'efface sur les 20 % premiers, la vidéo se rogne
  // en bandeau arrondi (marges 8 px) avec une parallaxe interne de -37,5 %, le paragraphe monte depuis 75 %
  // de l'écran et, 0,4 avant la fin, ses lignes sortent de leur masque l'une après l'autre.
  const introRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => { if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setMorph(true); }, []);
  useEffect(() => {
    if (!morph) return;
    const gsap = initGsap();
    let split: SplitText | undefined;
    let tl: gsap.core.Timeline | undefined;
    let dead = false;
    document.fonts.ready.then(() => {
      const w = wrap.current, p = introRef.current;
      if (dead || !w || !p) return;
      split = SplitText.create(p, { type: 'lines', mask: 'lines', linesClass: 'rv-line' });
      gsap.set(split.lines, { yPercent: 100 });
      tl = gsap.timeline({ scrollTrigger: { trigger: w, start: 'top top', end: () => `+=${innerHeight}`, scrub: true, invalidateOnRefresh: true } });
      tl.fromTo(w, { '--p': 0 }, { '--p': 1, duration: 1, ease: 'none' }, 0);
      tl.fromTo(p, { y: () => innerHeight * 0.75 }, { y: 0, duration: 1, ease: 'none' }, 0);
      tl.to(split.lines, { yPercent: 0, stagger: 0.067, duration: 0.2, ease: 'kline' }, 0.6);
      ScrollTrigger.refresh();
    });
    // Le texte peut dépasser un écran (tablette à l'horizontale) : la section s'allonge d'autant, sans chevauchement.
    const intro = wrap.current?.querySelector<HTMLElement>('[data-intro]');
    const ro = new ResizeObserver(() => { if (intro && wrap.current) wrap.current.style.setProperty('--intro-h', `${intro.scrollHeight}px`); });
    if (intro) ro.observe(intro);
    return () => { ro.disconnect(); dead = true; tl?.scrollTrigger?.kill(); tl?.kill(); split?.revert(); wrap.current?.style.removeProperty('--p'); };
  }, [morph]);

  // Pastille « Lire » qui suit le curseur sur la vidéo (desktop).
  const pillMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = pillRef.current; if (!el) return;
    const r = e.currentTarget.getBoundingClientRect();
    el.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px) translate(-50%, -50%)`;
    el.style.opacity = '1';
  };
  const pillHide = () => { if (pillRef.current) pillRef.current.style.opacity = '0'; };

  // Sélection (code de référence fourni) : une carte devient active quand elle passe au milieu de l'écran
  // (« top center » → « bottom center », en descendant comme en remontant). Le bloc de gauche apparaît
  // en fondu lié au scroll, du haut de la section au milieu de l'écran jusqu'au haut à 25 %.
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mq = matchMedia('(min-width: 1194px)');
    let raf = 0;
    const pick = () => {
      raf = 0;
      const mid = innerHeight / 2;
      let i = 0;
      cards.current.forEach((el, k) => { if (el && el.getBoundingClientRect().top <= mid) i = k; });
      setActive(i);
      const sec = selRef.current, panel = panelRef.current;
      if (sec && panel) {
        const top = sec.getBoundingClientRect().top;
        const o = mq.matches ? Math.min(1, Math.max(0, (mid - top) / (innerHeight * 0.25))) : 1;
        panel.style.setProperty('--left-fade', o.toFixed(3));
      }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(pick); };
    pick();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <section aria-label="Présentation" data-morph={morph}>
        <div ref={wrap} className={s.heroWrap}>
        <div className={s.stage}>
        <div className={s.hero}>
          <AutoVideo className={s.heroVideo} src={media(home.showreel.id)} paused={paused} />
          <button type="button" className={s.pz} aria-label="Lire la bande démo" tabIndex={-1} onClick={() => setPlayer(true)} onMouseMove={pillMove} onMouseLeave={pillHide} />
          <span ref={pillRef} className={s.cur} aria-hidden="true"><Play /><span className="t-over">Lire</span></span>
          <button type="button" className={s.play} aria-label="Lire la bande démo" onClick={() => setPlayer(true)}><Play /></button>
          <h1 className={`${s.h1} t-display`}>{site.name}<span lang="en">{site.tagline}</span></h1>
          <button type="button" className={s.pause} aria-label={paused ? 'Relancer la vidéo' : 'Mettre la vidéo en pause'} aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
            <VideoToggle paused={paused} />
          </button>
        </div>
        {/* Texte sous la vidéo : une boîte invisible donne la hauteur finale du bandeau. */}
        <div className={s.intro} data-intro>
          {morph ? <div className={s.introRef} aria-hidden="true" /> : <AutoVideo className={s.introVideo} src={media(home.showreel.id)} paused={paused} />}
          <div className={s.introGrid}>
            <p ref={introRef} className={`${s.introText} t-sec`} data-reveal="off">
              {home.intro.lead}
              <span className="c-2">{home.intro.rest}</span>
            </p>
          </div>
        </div>
        </div>
        </div>
      </section>

      <section ref={selRef} aria-labelledby="h-selection" className={s.sel} data-morph={morph}>
        <div className={s.selHeadM}>
          <h2 id="h-selection" className={`${s.selTitleM} t-sec`}>{home.selection.title}</h2>
          {/* Mobile et tablette : lien texte équivalent au bloc « Tous les projets », même transition. */}
          <Link href="/work/" className={`${s.allM} t-over c-2`} data-cover><span aria-hidden="true">[</span><span>{home.selection.all}</span><span aria-hidden="true">]</span></Link>
        </div>
        <div ref={panelRef} className={s.panel} aria-hidden="true">
          {/* Nom qui roule : les projets passés attendent en haut, les suivants en bas, l'actif au centre. */}
          <p className={`${s.panelTitle} t-sec`} data-left-fade>{home.selection.title}<span className={s.panelName}>
            {selection.map((p, i) => <span key={p.slug} data-pos={i < active ? 'before' : i > active ? 'after' : 'active'}>{p.name}</span>)}
          </span></p>
          {/* Description et étiquette : fondu croisé (extinction immédiate 167 ms, allumage après 333 ms). */}
          <div className={`${s.panelText} ${s.fader} t-small`} data-left-fade>
            {selection.map((p, i) => <p key={p.slug} data-on={i === active}>{p.intro ?? p.summary}</p>)}
          </div>
          <div className={`${s.panelMiniWrap} ${s.fader}`} data-left-fade>
            {selection.map((p, i) => (
              <div key={p.slug} className={s.panelMini} data-on={i === active}>
                {p.logo && <span className={s.panelLogo} data-mark={p.logo.mark || undefined} style={{ background: p.logo.bg }}><img src={media(p.logo.id)} alt="" /></span>}
                <div className={s.panelMeta}>
                  <span className="t-small">{p.summary}</span>
                  <span className="t-over-s c-2">{[p.year, p.sector].filter(Boolean).join(', ')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <ul className={s.cards}>
          {selection.map((p, i) => (
            <li key={p.slug} ref={(el) => { cards.current[i] = el; }} data-i={i} className={s.card} data-dim={i !== active}>
              <Link href={projectPath(p.slug)} aria-label={`Voir le projet ${p.name}`} data-fly>
                <picture>
                  {p.coverMobile && <source media="(max-width: 833px)" srcSet={media(p.coverMobile.id)} />}
                  <img className={s.cardImg} src={media(p.cover.id)} alt={p.cover.alt} style={{ background: p.cover.bg }} loading={i ? 'lazy' : 'eager'} />
                </picture>
                <div className={s.cap}>
                  <span className="t-body block">{p.name}</span>
                  <span className="t-body block c-2">{p.summary}</span>
                  <span className={s.capArrow}><ArrowUpRight /></span>
                </div>
              </Link>
            </li>
          ))}
          <li><Link href="/work/" className={`${s.allCard} t-over`} aria-label="Voir tous les projets" data-cover><span className="bracket"><span aria-hidden="true">[</span><span>{home.selection.all}</span><span aria-hidden="true">]</span></span></Link></li>
        </ul>
      </section>

      <section aria-labelledby="h-services" className={s.svc} data-reveal-skip>
        <h2 id="h-services" className={`${s.svcHead} t-headline`}>{home.services.title}<span>{home.services.subtitle}</span></h2>
        <div className={s.svcList}>
          {home.services.cards.map((c, i) =>
            i === 0 ? (
              <Link key={c.anchor} href={`/services/#${c.anchor}`} className={s.svcMain}>
                <img src={media(c.image.id)} alt={c.image.alt} style={{ background: c.image.bg }} loading="lazy" />
                <h3 className="t-body">{c.title}</h3>
                <p className="t-small">{c.text}</p>
              </Link>
            ) : (
              <Link key={c.anchor} href={`/services/#${c.anchor}`} className={s.svcRow}>
                <img src={media(c.thumb!.id)} alt="" loading="lazy" />
                <span className="t-body">{c.title}</span>
              </Link>
            ),
          )}
          <div className={s.svcAll}><Link href="/services/" className="bracket t-over"><span aria-hidden="true">[</span><span>{home.services.all}</span><span aria-hidden="true">]</span></Link></div>
        </div>
        <div className={s.svcBar}>
          <h2 className="t-over" aria-hidden="true"><span>{home.services.title}</span><span className="c-2">{home.services.subtitle}</span></h2>
          <Link href="/services/" className="bracket t-over"><span aria-hidden="true">[</span><span>{home.services.all}</span><span aria-hidden="true">]</span></Link>
        </div>
        <div className={s.svcCards}>
          {home.services.cards.map((c) => (
            <Link key={c.anchor} href={`/services/#${c.anchor}`} className={s.svcCard}>
              <img src={media(c.image.id)} alt={c.image.alt} style={{ background: c.image.bg }} loading="lazy" />
              <h3 className="t-body">{c.title}</h3>
              {c.text && <p className="t-small">{c.text}</p>}
              <div className={s.tagRow}><span className={`${s.tag} t-over`}>{c.tag}</span><span className="t-mono c-2">{c.meta}</span></div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="h-contact" className={s.contact}>
        <h2 id="h-contact" className={`${s.contactTitle} t-sec`} data-reveal="off">{home.contact.title}<span>{home.contact.subtitle}</span></h2>
        <div className={s.rows} data-reveal="stagger">
          {home.contact.rows.map((r) => (
            <div key={r.title} className={s.row}>
              <div className={s.rule} />
              <div className={s.rowGrid}>
                <h3 className={`${s.rowTitle} t-body`}>{r.title}</h3>
                <div className={`${s.rowBody} t-body`}>
                  {'text' in r && <p className={s.rowText}>{r.text}</p>}
                  {'email' in r && <a href={`mailto:${site.email}`}>{site.email.replace('@', '@​')}</a>}
                  {'socials' in r && site.socials.map((x) => <a key={x.label} href={x.href}>{x.label}</a>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <ShowreelPlayer open={player} onClose={() => setPlayer(false)} src={media(home.showreel.id)} />
    </>
  );
}
