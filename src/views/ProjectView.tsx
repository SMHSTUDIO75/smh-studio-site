'use client';
import { useEffect, useRef, useState } from 'react';
import { nextProject, projectBySlug, projects } from '@/content/projects';
import { nextSection, projectPages, type Block, type Img } from '@/content/projectPages';
import { ArrowUpRight, Plus } from '@/components/Icons';
import { media } from '@/lib/media';
import { reducedMotion } from '@/lib/motion';
import { Link } from '@/lib/router';
import { projectPath } from '@/lib/routes';
import { scrollToId as goTo } from '@/lib/scroll';
import s from './Project.module.css';

const Pic = ({ img, eager }: { img: Img; eager?: boolean }) => (
  <img
    src={media(img.id)} alt={img.alt} loading={eager ? 'eager' : 'lazy'} decoding="async"
    style={{ background: img.bg ?? '#202020', objectPosition: img.pos, objectFit: img.fit }}
  />
);

function BlockView({ b }: { b: Block }) {
  if (b.kind === 'full') return <div className={s.frame} style={{ aspectRatio: b.ratio ?? '16 / 9' }}><Pic img={b.img} /></div>;
  if (b.kind === 'duo') return <div className={s.duo}>{b.imgs.map((im) => <div key={im.id} className={s.frame}><Pic img={im} /></div>)}</div>;
  return (
    <div className={s.trio}>
      {b.imgs.map((im, k) => <div key={im.id} className={`${s.frame} ${k === 0 ? s.trioBig : ''}`}><Pic img={im} /></div>)}
    </div>
  );
}

export function ProjectView({ slug }: { slug: string }) {
  const p = projectBySlug(slug)!;
  const page = projectPages[slug];
  const next = nextProject(slug);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [bar, setBar] = useState(false);
  const [toc, setToc] = useState(false);
  const chapters = useRef<(HTMLElement | null)[]>([]);
  const nextRef = useRef<HTMLElement | null>(null);
  const topRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [near, setNear] = useState(false);
  const [done, setDone] = useState(false);
  const [shot, setShot] = useState(0);
  const [intro, ...rest] = page.chapters;
  // Carte « à suivre » : la couverture puis les images du projet suivant, en coupes franches (Koto).
  const nextImgs = [next.cover, ...projectPages[next.slug].chapters.flatMap((c) => c.blocks.flatMap((b) => (b.kind === 'full' ? [b.img] : b.imgs)))].slice(0, 6);

  // Chapitre actif (relevé Koto) : bascule quand le filet du chapitre passe à 70 % de la hauteur de l'écran,
  // dans les deux sens de scroll (dernier chapitre dont le haut est au-dessus de cette ligne).
  useEffect(() => {
    const on = () => {
      const line = innerHeight * 0.7;
      let k = 0;
      chapters.current.forEach((el, i) => { if (el && el.getBoundingClientRect().top <= line) k = i; });
      setActive(k);
    };
    on();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, [slug]);

  // Barre de sommaire (mobile, tablette) : cachée en haut, monte dès qu'on descend, redescend au dernier écran.
  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? Math.min(1, scrollY / max) : 0);
      const nextTop = nextRef.current?.getBoundingClientRect().top ?? Infinity;
      setBar(scrollY > 40 && nextTop >= innerHeight - 1);
    };
    on();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, [slug]);
  useEffect(() => { if (!bar) setToc(false); }, [bar]);

  // Fin de projet (relevé Koto) : quand la dernière page est atteinte, le contenu se fige, glisse vers la
  // gauche et s'assombrit au fil du scroll ; la carte du projet suivant grandit depuis le coin bas droit ;
  // en fin de course, titres et liens apparaissent en fondu (0,3 s).
  useEffect(() => {
    const top = topRef.current, stage = stageRef.current, run = nextRef.current;
    if (!top || !stage || !run) return;
    const card = stage.querySelector<HTMLElement>('[data-card]');
    const reduce = reducedMotion();
    const fit = () => top.style.setProperty('--top-h', `${top.offsetHeight}px`);
    const ro = new ResizeObserver(fit);
    ro.observe(top);
    // Progression lissée (comme un scrub GSAP) : la cible suit le scroll, l'affichage la rejoint en douceur,
    // ce qui gomme les crans de molette. Transform et opacity seulement, couches GPU pendant la séquence.
    let raf = 0, cur = 0, target = 0;
    const read = () => {
      const vh = innerHeight;
      return Math.min(1, Math.max(0, (vh - run.getBoundingClientRect().top) / run.offsetHeight));
    };
    const apply = (p: number) => {
      const q = reduce ? (p > 0.5 ? 1 : 0) : p;
      const on = q > 0.0005;
      top.style.transform = on ? `translate3d(${-50 * q}vw,0,0)` : '';
      top.style.opacity = on ? String(1 - 0.7 * q) : '';
      top.style.willChange = on ? 'transform, opacity' : '';
      stage.style.setProperty('--p', on ? q.toFixed(4) : '0');
      stage.dataset.on = String(on);
      if (card) card.style.setProperty('--p', on ? q.toFixed(4) : '0');
      setNear(on);
      setDone(q > 0.9);
    };
    const tick = () => {
      raf = 0;
      target = read();
      cur += (target - cur) * (reduce ? 1 : 0.12);
      if (Math.abs(target - cur) < 0.0005) cur = target;
      apply(cur);
      if (cur !== target) raf = requestAnimationFrame(tick);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    fit(); cur = target = read(); apply(cur);
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); removeEventListener('scroll', on); removeEventListener('resize', on); top.style.transform = ''; top.style.opacity = ''; top.style.willChange = ''; };
  }, [slug]);
  useEffect(() => {
    if (!near || reducedMotion()) return;
    // N'avance que vers une image déjà chargée : pas de carte vide pendant un chargement.
    const t = window.setInterval(() => setShot((v) => {
      const imgs = stageRef.current?.querySelectorAll<HTMLImageElement>('[data-card] img');
      if (!imgs) return v;
      for (let d = 1; d < imgs.length; d++) {
        const k = (v + d) % imgs.length;
        if (imgs[k].complete && imgs[k].naturalWidth) return k;
      }
      return v;
    }), 600);
    return () => window.clearInterval(t);
  }, [near, nextImgs.length]);

  const C = 2 * Math.PI * 11;
  const meta = (
    <div className={`${s.meta} t-over c-2`}><p>{p.sector}</p><span aria-hidden="true" /><p>{p.year}</p></div>
  );

  return (
    <article className={s.page} data-project={slug} data-reveal-skip>
      <div ref={topRef} className={s.top}>
        <aside className={s.aside} aria-label="Sommaire du projet">
          <div className={s.asideHead}>
            <div><h1 className="t-title">{p.name}</h1><p className="t-title c-2">{p.summary}</p></div>
            {meta}
          </div>
          <nav aria-label="Chapitres" className={s.nav}>
            {page.chapters.map((c, k) => (
              <a key={c.id} href={`#${c.id}`} className="t-body" aria-current={k === active ? 'true' : undefined} onClick={(e) => { e.preventDefault(); goTo(c.id); }}>
                <span className={s.navDot} aria-hidden="true" />{c.label}
              </a>
            ))}
          </nav>
          <div className={s.credits}>
            <h2 className="t-small">Crédits</h2>
            <p className="t-small c-2">{page.credits}</p>
          </div>
        </aside>

        <div className={s.main}>
          <div className={s.cover} data-cover>
            <picture>
              {p.coverMobile && <source media="(max-width: 833px)" srcSet={media(p.coverMobile.id)} />}
              <img src={media(p.cover.id)} alt={p.cover.alt} style={{ background: p.cover.bg }} data-portrait-fit={p.cover.portraitFit} />
            </picture>
          </div>

          {/* Mobile et tablette : titre et introduction sous le média d'ouverture, sans titre de chapitre */}
          <div className={s.mHead}>
            <div className={s.mTitle}>
              <div><h1 className="t-title">{p.name}</h1><p className="t-title c-2">{p.summary}</p></div>
              {meta}
            </div>
          </div>

          <div className={s.flow}>
            <section id={intro.id} data-i={0} ref={(el) => { chapters.current[0] = el; }} className={`${s.chapter} ${s.intro}`} aria-label={intro.label}>
              <h2 className={`${s.introTitle} t-title`}>{intro.title}</h2>
              <div className={s.text}>{intro.body.map((t, k) => <p key={k} className="t-body c-2">{t}</p>)}</div>
            </section>
            {intro.blocks.map((b, k) => <BlockView key={k} b={b} />)}

            {rest.map((c, n) => (
              <div key={c.id} className={s.group}>
                <section id={c.id} data-i={n + 1} ref={(el) => { chapters.current[n + 1] = el; }} className={s.chapter} aria-labelledby={`h-${c.id}`}>
                  <h2 id={`h-${c.id}`} className={`${s.label} t-over c-2`}>{c.label}</h2>
                  <div className={s.right}>
                    <p className={`${s.chTitle} t-title`}>{c.title}</p>
                    <div className={s.text}>{c.body.map((t, k) => <p key={k} className="t-body c-2">{t}</p>)}</div>
                  </div>
                </section>
                {c.blocks.map((b, k) => <BlockView key={k} b={b} />)}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Piste de fin : un écran de scroll pendant lequel la scène « à suivre » (fixe) prend le relais. */}
      <section ref={nextRef} className={s.next} aria-labelledby="h-next">
        <div
          ref={stageRef} className={s.stage} data-done={done}
          onFocus={() => { if (!done) window.scrollTo({ top: document.documentElement.scrollHeight }); }}
        >
          <div className={s.stageBg} aria-hidden="true" />
          <div className={s.nextIn}>
            <div className={`${s.nextHead} ${s.fade}`}>
              <h2 id="h-next" className="t-over c-2">{nextSection.label}</h2>
              <Link href="/work/" className={`${s.all} ${s.allM} t-over`}><span aria-hidden="true">[</span><span>{nextSection.allLabel}</span><span aria-hidden="true">]</span></Link>
              <p className={s.nextName}>
                <Link href={projectPath(next.slug)}><span>{next.name}</span><span className="c-2">{next.summary}</span></Link>
              </p>
            </div>
            <div className={s.nextFoot}>
              <div className={`${s.cta} ${s.fade}`}>
                <p className="t-small">{nextSection.contactTitle}<span className="c-2">{nextSection.contactText}</span></p>
                <div><Link href="/contact/" className={s.ctaBtn}><span className="t-over">{nextSection.contactCta}</span><ArrowUpRight /></Link></div>
              </div>
              <div className={s.nextCard}>
                <div className={`${s.nextCardHead} ${s.fade} t-over c-2`}>
                  <Link href="/work/" className={s.all}><span aria-hidden="true">[</span><span>{nextSection.allLabel}</span><span aria-hidden="true">]</span></Link>
                  <p>({projects.length})</p>
                </div>
                <Link href={projectPath(next.slug)} className={s.nextImg} data-card tabIndex={-1} aria-hidden="true">
                  {(near ? nextImgs : nextImgs.slice(0, 1)).map((im, k) => (
                    <img
                      key={im.id} src={media(im.id)} alt="" loading={near ? 'eager' : 'lazy'} decoding="async"
                      data-on={k === (near ? shot : 0)} style={{ background: im.bg ?? '#202020', objectPosition: 'pos' in im ? im.pos : undefined }}
                      data-portrait-fit={k === 0 ? next.cover.portraitFit : undefined}
                    />
                  ))}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Barre de sommaire fixe, mobile et tablette */}
      <div className={s.bar} data-show={bar} aria-hidden={!bar}>
        {toc && (
          <ul id="sommaire" className={s.toc}>
            {page.chapters.map((c, k) => (
              <li key={c.id}><a href={`#${c.id}`} className="t-over" aria-current={k === active ? 'true' : undefined} onClick={(e) => { e.preventDefault(); setToc(false); goTo(c.id); }}>{c.label}</a></li>
            ))}
          </ul>
        )}
        <div className={s.barRow}>
          <p className="t-over c-2">{p.name}</p>
          <button type="button" className={s.barBtn} aria-expanded={toc} aria-controls="sommaire" tabIndex={bar ? 0 : -1} onClick={() => setToc((v) => !v)}>
            <span className="t-over">{page.chapters[active].label}</span>
            <span className={s.ring} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
                <circle cx="12" cy="12" r="11" stroke="#fff" strokeOpacity="0.2" strokeWidth="1.25" />
                <circle cx="12" cy="12" r="11" stroke="#fff" strokeWidth="1.25" strokeDasharray={`${C * progress} ${C}`} />
              </svg>
              <Plus className={toc ? s.plusOpen : undefined} />
            </span>
            <span className="sr-only">{toc ? 'Fermer le sommaire' : 'Ouvrir le sommaire'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
