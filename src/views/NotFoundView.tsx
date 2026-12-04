'use client';
import { Link } from '@/lib/router';
import s from './NotFound.module.css';

// 404 (planches NotFound*) : grand 404 en filigrane, ligne d'erreur à gauche, deux boutons centrés en bas.
export function NotFoundView() {
  return (
    <div className={s.page}>
      <div className={s.ghost} aria-hidden="true"><span>404</span></div>
      <div className={s.line}>
        <h1 className="t-over">Erreur 404</h1>
        <p className="t-over c-2">Page introuvable</p>
      </div>
      <div className={s.actions}>
        <Link href="/" className={`${s.btn} ${s.glass}`}><span className="t-over">Accueil</span></Link>
        <Link href="/work/" className={s.btn}><span className="t-over">Voir les projets</span></Link>
      </div>
    </div>
  );
}
