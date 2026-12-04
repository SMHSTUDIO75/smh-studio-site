'use client';
import { useEffect, useRef, useState } from 'react';
import type { LegalPage, Para } from '@/content/legal';
import { Link } from '@/lib/router';
import s from './Legal.module.css';

function P({ p, className }: { p: Para; className?: string }) {
  return (
    <p className={className}>
      {p.map((r, k) => typeof r === 'string' ? r
        : r.href.startsWith('/') ? <Link key={k} href={r.href} className={s.u}>{r.text}</Link>
        : <a key={k} href={r.href} className={s.u}>{r.text}</a>)}
    </p>
  );
}

/** Défilement doux d'environ 1,2 s vers une section (relevé Koto), coupé si « réduire les animations ». */
function scrollToEl(el: HTMLElement) {
  const target = el.getBoundingClientRect().top + scrollY - 60;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { scrollTo(0, target); return; }
  const from = scrollY, d = target - from, t0 = performance.now(), dur = 1200;
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const step = (now: number) => { const t = Math.min(1, (now - t0) / dur); scrollTo(0, from + d * ease(t)); if (t < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

export function LegalView({ page }: { page: LegalPage }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  // Le tiret du sommaire suit la section lue : bascule au premier tiers de l'écran.
  useEffect(() => {
    const on = () => {
      let a = 0;
      refs.current.forEach((el, k) => { if (el && el.getBoundingClientRect().top < innerHeight / 3) a = k; });
      setActive(a);
    };
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);

  return (
    <div className={s.page}>
      <div className={s.side}>
        <div className={s.title}><h1 className="t-sec">{page.title}</h1><p className="t-sec c-2">{page.subtitle}</p></div>
        <nav className={s.toc} aria-label="Sommaire">
          {page.sections.map((sec, k) => (
            <a key={sec.id} href={`#${sec.id}`} aria-label={sec.label} aria-current={k === active ? 'true' : undefined}
              onClick={(e) => { e.preventDefault(); const el = refs.current[k]; if (el) scrollToEl(el); }}>
              <span className={s.dash} />
              <span className={s.tip}><span className="t-small">{sec.label}</span></span>
            </a>
          ))}
        </nav>
      </div>
      <div className={s.body}>
        <h2 className={`${s.introTitle} t-large`}>{page.introTitle}</h2>
        <P p={page.intro} className={`${s.intro} t-body`} />
        {page.sections.map((sec, k) => (
          <div key={sec.id}>
            <div className={s.rule} />
            <section id={sec.id} ref={(el) => { refs.current[k] = el; }} className={s.section} aria-labelledby={`h-${sec.id}`}>
              <div className={s.head}><p className="t-over">{k + 1}.0</p><h2 id={`h-${sec.id}`} className="t-over c-2">{sec.label}</h2></div>
              <div className={`${s.text} t-body c-2`}>
                {sec.body.map((p, i) => <P key={i} p={p} />)}
                {sec.list && <ul>{sec.list.map((p, i) => <li key={i}>{p.map((r, j) => typeof r === 'string' ? r : <a key={j} href={r.href} className={s.u}>{r.text}</a>)}</li>)}</ul>}
                {sec.after?.map((p, i) => <P key={i} p={p} />)}
              </div>
            </section>
          </div>
        ))}
      </div>
    </div>
  );
}
