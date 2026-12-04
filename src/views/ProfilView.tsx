'use client';
import { profil as p } from '@/content/profil';
import { ArrowUpRight } from '@/components/Icons';
import { media } from '@/lib/media';
import { Link } from '@/lib/router';
import { scrollToId } from '@/lib/scroll';
import s from './Profil.module.css';

export function ProfilView() {
  return (
    <div className={s.page}>
      <section aria-label="Ouverture" className={s.open}>
        <div className={s.openTop}>
          <h1 className="t-sec" data-reveal="off">{p.title}</h1>{' '}
          <p className="t-sec c-2" data-reveal="off">{p.lead}</p>
        </div>
        <div className={s.goto}>
          <p className="t-over c-2">{p.goTo}</p>
          <nav aria-label="Sections"><ul>{p.anchors.map((a) => (
            <li key={a.id}><a href={`#${a.id}`} className="t-over" onClick={(e) => { e.preventDefault(); scrollToId(a.id); }}>{a.label}</a></li>
          ))}</ul></nav>
        </div>
      </section>
      {/* Bandeau : parallaxe Koto, le média glisse dans son cadre. */}
      <div className={s.banner} data-parallax="-5,40" data-parallax-min="1194"><div className={s.bannerMedia} data-parallax-media><img src={media(p.banner.id)} alt={p.banner.alt} /></div></div>

      <section id="valeurs" aria-labelledby="h-valeurs" className={s.values}>
        <div className={s.rule} />
        <div className={s.kickerWrap}><div className={s.kicker}><h2 id="h-valeurs" className="t-over">{p.values.kicker[0]}</h2><p className="t-over c-2">{p.values.kicker[1]}</p></div></div>
        <p className={`${s.statement} t-sec c-2`} data-reveal="off"><span className="c-1">{p.values.strong}</span> {p.values.text}</p>
        <ul className={s.valueGrid} data-reveal="fade-list" data-reveal-skip>
          {p.values.items.map((v) => (
            <li key={v.title}>
              <div className={s.frame43}><img src={media(v.img.id)} alt={v.img.alt} loading="lazy" /></div>
              <div className={s.valueText}><h3 className="t-foot">{v.title}</h3><p className="t-small c-2">{v.text}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section id="portrait" aria-labelledby="h-portrait" className={s.portrait}>
        <p className={`${s.bio} t-sec`} data-reveal="off">{p.portrait.bio}</p>
        <div className={s.portraitRow}>
          <h2 id="h-portrait" className="t-over">{p.portrait.label}</h2>
          <div className={s.photo} data-reveal-skip><img src={media(p.portrait.img.id)} alt={p.portrait.img.alt} loading="lazy" /></div>
          <p className={`${s.name} t-over`}>{p.portrait.name}<span className={`${s.role} c-2`}>{p.portrait.role}</span></p>
        </div>
      </section>

      <section id="localisation" aria-labelledby="h-loc" className={s.places}>
        <div className={s.rule} />
        <div className={s.kickerWrap}><div className={s.kicker}><h2 id="h-loc" className="t-over">{p.places.kicker[0]}</h2><p className="t-over c-2">{p.places.kicker[1]}</p></div></div>
        <p className={`${s.statement} ${s.wide} t-sec c-2`} data-reveal="off"><span className="c-1">{p.places.strong}</span> {p.places.text}</p>
        <ul className={s.placeGrid}>
          {p.places.items.map((c) => (
            <li key={c.city}>
              <div className={s.frame43} data-reveal-skip><img src={media(c.img.id)} alt={c.img.alt} loading="lazy" style={{ objectPosition: c.img.pos }} /></div>
              <div className={s.placeText}><h3 className="t-body">{c.city}</h3><p className="t-mono c-2">{c.country}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="h-contact" className={s.contact} data-reveal-skip>
        <div className={s.kicker}><h2 id="h-contact" className="t-over">{p.contact.kicker[0]}</h2><p className="t-over c-2">{p.contact.kicker[1]}</p></div>
        <div>
          <p className="t-sec">{p.contact.text}</p>
          <div className={s.ctaWrap}><Link href="/contact/" className={s.cta}><span className="t-over">{p.contact.cta}</span><ArrowUpRight /></Link></div>
        </div>
      </section>
    </div>
  );
}
