'use client';
import { useEffect, useId, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { site } from '@/content/site';
import { studioStatus, widgets as w } from '@/content/widgets';
import { media } from '@/lib/media';
import { Link } from '@/lib/router';
import { useDialog } from '@/lib/useDialog';
import { useParisTime } from '@/lib/useParisTime';
import { Copy, Turn } from './Icons';
import { Logo } from './Logo';
import s from './WidgetsPanel.module.css';

/**
 * Panneau des widgets (prototypes NavDesktop / WidgetsDesktop / WidgetsMobile, relevé Koto du 28/11).
 * Desktop et tablette : sélecteur, colonne droite (carte de visite, disponibilité), colonne gauche
 * (histoires de projets, sceau, heure de Paris), chacun avec sa courbe d'entrée et de sortie.
 * Mobile : voile plein écran, une page défilante.
 */
export function WidgetsPanel({ open, closing, onClose }: { open: boolean; closing: boolean; onClose: () => void }) {
  const ref = useDialog<HTMLDivElement>(open, onClose);
  const t = useParisTime();
  const sealId = 'wgs' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const status = studioStatus(t.weekday, t.h);
  const [flip, setFlip] = useState(false);
  const [copy, setCopy] = useState<'idle' | 'ok' | 'ko'>('idle');
  const [slide, setSlide] = useState(0);

  // Histoires : 5 s par diapositive pendant que le panneau est ouvert. La fin du remplissage de la barre active
  // fait passer à la suivante (une seule horloge : barre et image restent synchronisées) ; retour à la 1re = barres remises à zéro.
  // Animations réduites : pas de barre animée, on garde un minuteur de 5 s.
  useEffect(() => {
    if (!open) return;
    setSlide(0);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setSlide((v) => (v + 1) % w.stories.length), 5000);
    return () => window.clearInterval(id);
  }, [open]);
  const nextSlide = () => setSlide((v) => (v + 1) % w.stories.length);

  const onCopy = async (e: MouseEvent) => {
    e.stopPropagation();
    try { await navigator.clipboard.writeText(site.email); setCopy('ok'); } catch { setCopy('ko'); }
    window.setTimeout(() => setCopy('idle'), 1600);
  };
  const onCardKey = (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlip((v) => !v); } };
  const hh = String(t.h).padStart(2, '0'), mm = String(t.m).padStart(2, '0');

  const card = (
    <div className={s.card} data-flip={flip} role="button" tabIndex={0} aria-pressed={flip} aria-label={flip ? 'Carte de visite, verso. Retourner la carte' : 'Carte de visite, recto. Retourner la carte'} title="Retourner la carte" onClick={() => setFlip((v) => !v)} onKeyDown={onCardKey}>
      <div className={s.cin}>
        <div className={s.cf} aria-hidden={flip}>
          <div className={s.shine} />
          <div className={s.clogo}><Logo width="100%" /></div>
          <span className={`${s.btn} ${s.gl} ${s.cturn}`} aria-hidden="true"><span className={s.pill}><span className={s.fill} /></span><span className={s.ic}><Turn /></span></span>
          <div className={s.cline}><p className="t-over">{w.cardFront.left}</p><p className="t-over">{w.cardFront.right}</p></div>
        </div>
        <div className={`${s.cf} ${s.cb}`} aria-hidden={!flip}>
          <div className={s.cid}><p>{site.owner}</p><p className="c-2">{site.role}</p></div>
          <span className={`${s.btn} ${s.gl} ${s.cturn}`} aria-hidden="true"><span className={s.pill}><span className={s.fill} /></span><span className={s.ic}><Turn /></span></span>
          <div className={s.cct}>
            <div>
              <p className="t-over" aria-live="polite">{copy === 'ok' ? 'Email copié' : copy === 'ko' ? 'Copie impossible ici' : 'Dites bonjour'}</p>
              <p className="t-over" style={{ color: 'var(--c-light-grey, #ccc)', marginTop: 4 }}>{site.email}</p>
            </div>
            <button type="button" className={`${s.btn} ${s.gl}`} aria-label="Copier l’adresse email" tabIndex={flip ? 0 : -1} onClick={onCopy}>
              <span className={s.pill}><span className={s.fill} /></span><span className={s.ic}><Copy /></span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const seal = (k: string) => (
    <div className={`${s.box} ${s.clk} ${s.seal}`} role="img" aria-label="Sceau SMH STUDIO, studio indépendant à Paris">
      <svg className={s.ring} viewBox="0 0 100 100" aria-hidden="true">
        <defs><path id={sealId + k} d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" /></defs>
        <text><textPath href={`#${sealId}${k}`} textLength="230" lengthAdjust="spacing">{w.seal}</textPath></text>
      </svg>
      <div className={s.slogo}><Logo width="100%" /></div>
    </div>
  );

  const clock = (
    <div className={`${s.box} ${s.clk} ${s.time}`} role="img" aria-label={`Heure de Paris : ${hh}:${mm}, ${status.text}`}>
      <p className={`t-over-s ${s.tl}`}>{site.city}</p>
      <p className={s.tt} aria-hidden="true">{hh}<span className={s.tc}>:</span>{mm}</p>
      <p className={`t-over-s ${s.ts}`} style={{ color: status.open ? 'var(--c-white)' : 'var(--c-text-secondary)' }}>{status.text}</p>
    </div>
  );

  const stories = (
    <div className={s.car}>
      {w.stories.map((p, i) => (
        <Link key={p.slug} href={`/projets/${p.slug}/`} className={s.slide} data-on={i === slide} aria-label={`Voir le projet ${p.name}`} tabIndex={i === slide ? 0 : -1} aria-hidden={i !== slide}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={media(p.img)} alt="" loading="lazy" />
          <div className={s.stg} />
          <div className={s.stx}><p className="t-over">{p.name}</p><p className="t-over" style={{ color: '#ccc' }}>{p.meta}</p></div>
        </Link>
      ))}
      <div className={s.bars} aria-hidden="true">
        {w.stories.map((p, i) => <div key={p.slug} className={s.bar} data-state={i < slide ? 'done' : i === slide ? 'on' : 'off'}><i key={i === slide ? `on-${slide}` : 'x'} onAnimationEnd={i === slide ? nextSlide : undefined} /></div>)}
      </div>
    </div>
  );

  const news = (
    <div className={s.news}>
      <div className={s.nh}>
        <h2 className="t-over">{w.availability.title}</h2>
        <Link href="/contact/" className={`${s.all} t-over`}><span className={`${s.b} ${s.b1}`}>[</span><span className={s.bt}>{w.availability.cta}</span><span className={`${s.b} ${s.b2}`}>]</span></Link>
      </div>
      <div>
        {w.availability.items.map((it) => (
          <div key={it.title} className={s.n}>
            <div className={s.nt}>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
              <p className="t-over-s">{it.tag}</p>
            </div>
            {it.kind === 'dot' && <div className={`${s.th} ${s.tile}`}><span className={s.dot} /></div>}
            {it.kind === 'date' && <div className={`${s.th} ${s.tile} ${s.date}`} role="img" aria-label={it.aria}><p className="t-over-s c-2">{it.month}</p><p className={s.dn}>{it.day}</p></div>}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {it.kind === 'img' && <div className={s.th}><img src={media(it.img)} alt="" loading="lazy" /></div>}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div ref={ref} className={s.root} data-open={open} data-out={closing} role="dialog" aria-modal="true" aria-label="Widgets" aria-hidden={!open} inert={!open}>
      <button type="button" className={s.ov} aria-label="Fermer les widgets" tabIndex={-1} onClick={onClose} />

      {/* Desktop et tablette */}
      <div className={s.in}>
        <div className={s.selw}>
          <div className={s.sel}>
            <div className={s.selb}>
              <span className={`${s.btn} ${s.on}`}><span className={s.pill}><span className={s.fill} /></span><span className="t-over" style={{ position: 'relative', zIndex: 1 }}>{site.city}</span></span>
            </div>
          </div>
        </div>
        <div className={s.row}>
          <div className={s.r}><div className={s.rt}><div className={s.ro}><div className={s.rc}>{card}{news}</div></div></div></div>
          <div className={s.l}><div className={s.lh}><div className={s.lt}><div className={s.lo}><div className={s.lc}>{stories}<div className={s.sq}><div>{seal('d')}</div><div>{clock}</div></div></div></div></div></div></div>
        </div>
      </div>

      {/* Mobile */}
      <div className={s.m}>
        <div className={s.mcol}>
          <p className={s.mt}>{site.city}</p>
          <div className={s.msc}>
            <div className={s.mpg}>
              {card}
              <div className={s.sq}>
                <div>{seal('m')}</div>
                <div>{clock}</div>
                <div>
                  <Link href="/contact/" className={`${s.box} ${s.clk} ${s.dmini}`}>
                    <span className={s.dot} />
                    <span className={s.dmt}><span className="t-over-s">{w.mini.title}</span><span className="t-over-s c-2">{w.mini.text}</span></span>
                  </Link>
                </div>
              </div>
              {stories}
            </div>
          </div>
        </div>
        <div className={s.mdots} aria-hidden="true"><span /></div>
      </div>
    </div>
  );
}
