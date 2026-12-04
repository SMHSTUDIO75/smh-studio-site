'use client';
import { useEffect, useRef, useState } from 'react';
import { services as sv } from '@/content/services';
import { ArrowUpRight } from '@/components/Icons';
import { media } from '@/lib/media';
import { Link, useNav } from '@/lib/router';
import { projectPath } from '@/lib/routes';
import { scrollToId } from '@/lib/scroll';
import s from './Services.module.css';

const anchors = [...sv.items.map((i) => ({ id: i.id, label: i.name })), { id: 'clients', label: 'Clients' }];

export function ServicesView() {
  const { route } = useNav();
  const [active, setActive] = useState(0);
  // Accordéons : un seul ouvert par service (code services-sync.html).
  const [open, setOpen] = useState<Record<number, number>>({});
  const blocks = useRef<(HTMLDivElement | null)[]>([]);

  // Desktop : un service devient actif quand la première ligne de sa phrase atteint le nom collé (356 px du haut, vidéo Koto).
  const mask = useRef<HTMLDivElement>(null);
  const maskCol = useRef<HTMLDivElement>(null);
  // La colonne du nom s'arrête sur la première ligne de la dernière phrase : le dernier nom (Campagne) remonte alors avec
  // son paragraphe au lieu de rester collé plus bas (vidéo Koto).
  useEffect(() => {
    const col = maskCol.current, m = mask.current;
    if (!col || !m) return;
    const fit = () => {
      const last = blocks.current[blocks.current.length - 1]?.querySelector('p');
      if (!m.offsetParent || !last) { col.style.height = ''; return; }
      col.style.height = `${last.getBoundingClientRect().top - col.getBoundingClientRect().top + ((m.firstElementChild as HTMLElement | null)?.offsetHeight ?? 0)}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    blocks.current.forEach((b) => b && ro.observe(b));
    addEventListener('resize', fit);
    return () => { ro.disconnect(); removeEventListener('resize', fit); };
  }, []);
  useEffect(() => {
    const on = () => {
      const line = mask.current?.offsetParent ? mask.current.getBoundingClientRect().top + 1 : 356;
      let a = 0;
      blocks.current.forEach((el, k) => { const ph = el?.querySelector('p'); if (ph && ph.getBoundingClientRect().top <= line) a = k; });
      setActive(a);
    };
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);

  // Arrivée avec une ancre (#marque depuis l'accueil) : on rejoint la section.
  useEffect(() => {
    if (route.section) requestAnimationFrame(() => scrollToId(route.section!));
  }, [route.section]);

  const c = sv.clients;
  return (
    <div className={s.page}>
      <section aria-label="Ouverture" className={s.open} data-reveal-skip>
        <div className={s.openTop}><h1 className="t-sec">{sv.title}</h1>{' '}<p className="t-sec c-2">{sv.lead}</p></div>
        <div className={s.goto}>
          <p className="t-over c-2">{sv.goTo}</p>
          <nav aria-label="Sections"><ul>{anchors.map((a) => (
            <li key={a.id}><a href={`#${a.id}`} className="t-over" onClick={(e) => { e.preventDefault(); scrollToId(a.id); }}>{a.label}</a></li>
          ))}</ul></nav>
        </div>
      </section>
      <div className={s.banner} data-parallax="-5,40" data-parallax-min="1194"><div className={s.bannerMedia} data-parallax-media><img src={media(sv.banner.id)} alt={sv.banner.alt} /></div></div>

      <section aria-labelledby="h-services" className={s.services}>
        <div className={s.rule} />
        <div className={s.grid}>
          <div className={s.sticky} data-reveal-skip>
            <div className={s.stickyIn}>
              <div className={s.kicker}><h2 id="h-services" className="t-over">{sv.kicker[0]}</h2><p className="t-over c-2">{sv.kicker[1]}</p></div>
              <p className={`${s.intro} t-body c-2`}>{sv.intro}</p>
              <div className={s.visual}>
                {sv.items.map((it, k) => (
                  <div key={it.id} className={s.slide} data-pos={k === active ? 'on' : k < active ? 'up' : 'down'}>
                    <div><img src={media(it.img.id)} alt={k === active ? it.img.alt : ''} style={{ background: it.img.bg ?? '#202020' }} /><i /></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className={s.maskCol} ref={maskCol} aria-hidden="true">
            <div className={s.mask} ref={mask}>
              {sv.items.map((it, k) => <span key={it.id} data-pos={k === active ? 'on' : k < active ? 'up' : 'down'}>{it.name}</span>)}
            </div>
          </div>
          <div className={s.blocks}>
            {sv.items.map((it, k) => (
              <div key={it.id} id={it.id} ref={(el) => { blocks.current[k] = el; }} className={s.block} data-on={k === active}>
                <div className={s.head}><h3 className={`${s.name} t-headline`}>{it.name}</h3>{' '}<p className={`${s.phrase} t-headline`}>{it.text}</p></div>
                <div className={s.mVisual} data-static-mobile><img src={media(it.img.id)} alt={it.img.alt} loading="lazy" style={{ background: it.img.bg ?? '#202020' }} /></div>
                <ul className={s.list}>{it.list.map((l, j) => {
                  const on = open[k] === j, cid = `acc-${it.id}-${j}`;
                  return (
                    <li key={l} className={s.acc} data-open={on}>
                      <button type="button" className={s.accBtn} aria-expanded={on} aria-controls={cid} onClick={() => setOpen((o) => ({ ...o, [k]: on ? -1 : j }))}>
                        <span className="t-body">{l}</span>
                        <span className={s.sign} aria-hidden="true">{on ? '−' : '+'}</span>
                      </button>
                      <div id={cid} className={s.accBody} inert={!on}><div><p className="t-body">{sv.details[l]}</p></div></div>
                    </li>
                  );
                })}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="clients" aria-labelledby="h-clients" className={s.clients} data-reveal-skip>
        <div className={s.rule} />
        <div className={s.kickerWrap}><div className={s.kicker}><h2 id="h-clients" className="t-over">{c.kicker[0]}</h2><p className="t-over c-2">{c.kicker[1]}</p></div></div>
        <p className={`${s.statement} t-sec c-2`}><span className="c-1">{c.strong}</span> {c.text}</p>
        <ul className={s.logos}>{c.logos.map((l) => <li key={l.id}><img src={media(l.id)} alt={l.alt} loading="lazy" /></li>)}</ul>
        <div className={s.testi}>
          <div className={s.testiRule}><span aria-hidden="true" /></div>
          <figure className={s.quote}>
            <svg viewBox="0 0 11 9" width="11" aria-hidden="true" fill="#fff"><path d="M6.3 8.6 6.1 8.2C6.6 5.6 7.6 2.9 8.8.6H11C10.5 2.9 10.2 5.4 10.1 8.6ZM.2 8.6 0 8.2C.5 5.6 1.5 2.9 2.7.6H4.9C4.4 2.9 4.1 5.4 4 8.6Z" /></svg>
            <blockquote className="t-title">{c.quote}</blockquote>
            <figcaption className="t-over"><span>{c.author}</span><span className="c-2">{c.authorRole}</span></figcaption>
          </figure>
          <Link href={projectPath(c.caseStudy.slug)} className={s.case} aria-label={`${c.caseStudy.label} : irestore`}>
            <img src={media(c.caseStudy.img.id)} alt={c.caseStudy.img.alt} loading="lazy" />
            <span className={s.caseIn}>
              <span className="t-over"><span className="c-meta">{c.caseStudy.label}</span><span>irestore</span></span>
              <span className={s.caseArrow}><ArrowUpRight /></span>
            </span>
          </Link>
        </div>
      </section>

      <section aria-labelledby="h-s-contact" className={s.contact} data-reveal-skip>
        <div className={s.kicker}><h2 id="h-s-contact" className="t-over">{sv.contact.kicker[0]}</h2><p className="t-over c-2">{sv.contact.kicker[1]}</p></div>
        <div>
          <p className="t-sec">{sv.contact.text}</p>
          <div className={s.ctaWrap}><Link href="/contact/" className={s.cta}><span className="t-over">{sv.contact.cta}</span><ArrowUpRight /></Link></div>
        </div>
      </section>
    </div>
  );
}
