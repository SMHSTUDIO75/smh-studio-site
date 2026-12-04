'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play } from './Icons';
import s from './Cursor.module.css';

/**
 * Curseur personnalisé (relevé Koto, mouse-interactions.html) : pastille floutée centrée sur le pointeur,
 * sans lissage. Une zone l'active avec data-cursor="texte" et data-cursor-icon="arrow|play".
 * Desktop seulement (≥ 1194 px, pointeur qui survole). La pastille est décorative : chaque zone garde son libellé accessible.
 */
export function Cursor() {
  const el = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState<{ text: string; icon: string } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1194px) and (hover: hover)');
    let zone: Element | null = null;
    const place = (x: number, y: number) => { if (el.current) el.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`; };
    const update = (t: EventTarget | null, x: number, y: number) => {
      const z = mq.matches && t instanceof Element ? t.closest('[data-cursor]') : null;
      if (z !== zone) {
        zone = z;
        setCur(z ? { text: z.getAttribute('data-cursor') || '', icon: z.getAttribute('data-cursor-icon') || 'arrow' } : null);
      }
      if (z) place(x, y);
    };
    const move = (e: PointerEvent) => { if (e.pointerType === 'mouse') update(e.target, e.clientX, e.clientY); };
    const leave = () => { zone = null; setCur(null); };
    // Au défilement, la zone sous le pointeur change sans mouvement de souris.
    let lx = -1, ly = -1;
    const track = (e: PointerEvent) => { lx = e.clientX; ly = e.clientY; };
    const scroll = () => { if (lx >= 0) update(document.elementFromPoint(lx, ly), lx, ly); };
    window.addEventListener('pointermove', track, { passive: true });
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('scroll', scroll, { passive: true });
    document.documentElement.addEventListener('mouseleave', leave);
    window.addEventListener('blur', leave);
    // Après un clic (ouverture d'un projet, lecteur vidéo), la pastille s'efface jusqu'au prochain mouvement.
    const click = () => { if (zone) leave(); };
    window.addEventListener('click', click);
    mq.addEventListener('change', leave);
    return () => {
      window.removeEventListener('pointermove', track);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('scroll', scroll);
      document.documentElement.removeEventListener('mouseleave', leave);
      window.removeEventListener('blur', leave);
      window.removeEventListener('click', click);
      mq.removeEventListener('change', leave);
    };
  }, []);

  return (
    <div ref={el} className={s.cursor} data-on={!!cur} aria-hidden="true">
      <div className={s.pill} data-icon={cur?.icon}>
        <span className="t-over">{cur?.text}</span>
        <span className={s.ico}>{cur?.icon === 'play' ? <Play /> : <ArrowUpRight />}</span>
      </div>
    </div>
  );
}
