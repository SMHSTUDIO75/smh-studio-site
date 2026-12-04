'use client';
import { media } from '@/lib/media';
import { Link } from '@/lib/router';
import { ArrowUpRight } from './Icons';
import s from './MiniCard.module.css';

/** Mini carte (Work : projet mis en avant ; Profil : étiquette Projets). Pastille de verre qui s'agrandit au survol.
 *  pop : l'étiquette jaillit en fin de page (link-widget.html) ; le contenu monte en fondu et la vignette passe de ronde à carrée. */
export function MiniCard({ href, img, bg, title, text, meta, className, pop }: { href: string; img: string; bg?: string; title: string; text: string; meta: string; className?: string; pop?: boolean }) {
  return (
    <Link href={href} className={`${s.card} ${className ?? ''}`} {...(pop ? { 'data-reveal': 'pop', 'data-pop-ease': 'soft' } : {})}>
      <span className={s.in} {...(pop ? { 'data-reveal-text': '' } : {})}>
        <span className={s.thumb} {...(pop ? { 'data-reveal-thumb': '' } : {})}><img src={media(img)} alt="" style={{ background: bg }} /></span>
        <span className={s.text}>
          <span className="t-body">{title}</span>
          <span className="t-body c-2">{text}</span>
          <span className={`${s.meta} t-over-s`}>{meta}</span>
        </span>
        <span className={s.gl} aria-hidden="true"><span className={s.pill}><i /></span><ArrowUpRight /></span>
      </span>
    </Link>
  );
}
