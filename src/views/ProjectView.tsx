'use client';
import { useEffect, useRef, useState } from 'react';
import { nextProject, projectBySlug, projects } from '@/content/projects';
import { nextSection, projectPages, type Block, type Img } from '@/content/projectPages';
import { ArrowUpRight, Plus } from '@/components/Icons';
import { media } from '@/lib/media';
import { Link } from '@/lib/router';
import { projectPath } from '@/lib/routes';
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

/** Défilement doux vers un chapitre (sans toucher à l'ancre, qui sert au routage de l'aperçu). */
function goTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 60, behavior: reduce ? 'auto' : 'smooth' });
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
  const [intro, ...rest] = page.chapters;

  // Chapitre actif : bascule au premier tiers de l'écran.
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); }),
      { rootMargin: '-33% 0px -66% 0px' },
    );
    chapters.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [slug]);

  // Barre de sommaire (mobile, tablette) : cachée en haut, monte dès qu'on descend, redescend au dernier écran.
  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? Math.min(1, scrollY / max) : 0);
      const nextTop = nextRef.current?.getBoundingClientRect().top ?? Infinity;
      setBar(scrollY > 40 && nextTop > innerHeight * 0.5);
    };
    on();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, [slug]);
  useEffect(() => { if (!bar) setToc(false); }, [bar]);

  const C = 2 * Math.PI * 11;
  const meta = (
    <div className={`${s.meta} t-over c-2`}><p>{p.sector}</p><span aria-hidden="true" /><p>{p.year}</p></div>
  );

  return (
    <article className={s.page}>
      <div className={s.top}>
        <aside className={s.aside} aria-label="Sommaire du projet">
          <div className={s.asideHead}>
            <div><h1 className="t-title">{p.name}</h1><p className="t-title c-2">{p.summary}</p></div>
            {meta}
          </div>
          <nav aria-label="Chapitres" className={s.nav}>
            {page.chapters.map((c, k) => (
              <a key={c.id} href={`#${c.id}`} className="t-body" aria-current={k === active ? 'true' : undefined} onClick={(e) => { e.preventDefault(); goTo(c.id); }}>
                {k === active && <span className={s.navDot} aria-hidden="true" />}{c.label}
              </a>
            ))}
          </nav>
          <div className={s.credits}>
            <h2 className="t-small">Crédits</h2>
            <p className="t-small c-2">{page.credits}</p>
          </div>
        </aside>

        <div className={s.main}>
          <div className={s.cover}>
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

      <section ref={nextRef} className={s.next} aria-labelledby="h-next">
        <div className={s.nextIn}>
          <div className={s.nextHead}>
            <h2 id="h-next" className="t-over c-2">{nextSection.label}</h2>
            <Link href="/work/" className={`${s.all} ${s.allM} t-over`}><span aria-hidden="true">[</span><span>{nextSection.allLabel}</span><span aria-hidden="true">]</span></Link>
            <p className={s.nextName}>
              <Link href={projectPath(next.slug)}><span>{next.name}</span><span className="c-2">{next.summary}</span></Link>
            </p>
          </div>
          <div className={s.nextFoot}>
            <div className={s.cta}>
              <p className="t-small">{nextSection.contactTitle}<span className="c-2">{nextSection.contactText}</span></p>
              <div><Link href="/contact/" className={s.ctaBtn}><span className="t-over">{nextSection.contactCta}</span><ArrowUpRight /></Link></div>
            </div>
            <div className={s.nextCard}>
              <div className={`${s.nextCardHead} t-over c-2`}>
                <Link href="/work/" className={s.all}><span aria-hidden="true">[</span><span>{nextSection.allLabel}</span><span aria-hidden="true">]</span></Link>
                <p>({projects.length})</p>
              </div>
              <Link href={projectPath(next.slug)} className={s.nextImg} tabIndex={-1} aria-hidden="true">
                <img src={media(next.cover.id)} alt="" loading="lazy" style={{ background: next.cover.bg }} data-portrait-fit={next.cover.portraitFit} />
              </Link>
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
