'use client';
import { media } from '@/lib/media';
import { Link } from '@/lib/router';
import { ArrowUpRight } from './Icons';
import s from './MiniCard.module.css';

/** Mini carte (Work : projet mis en avant ; Profil : widget Projets). Pastille de verre qui s'agrandit au survol. */
export function MiniCard({ href, img, bg, title, text, meta, className }: { href: string; img: string; bg?: string; title: string; text: string; meta: string; className?: string }) {
  return (
    <Link href={href} className={`${s.card} ${className ?? ''}`}>
      <img src={media(img)} alt="" style={{ background: bg }} />
      <span className={s.text}>
        <span className="t-body">{title}</span>
        <span className="t-body c-2">{text}</span>
        <span className={`${s.meta} t-over-s`}>{meta}</span>
      </span>
      <span className={s.gl} aria-hidden="true"><span className={s.pill}><i /></span><ArrowUpRight /></span>
    </Link>
  );
}
