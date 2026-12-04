import { legalNav, site } from '@/content/site';
import { media } from '@/lib/media';
import { Link } from '@/lib/router';
import { CopyEmail } from './CopyEmail';
import s from './Footer.module.css';

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.card}>
        <img src={media(site.footerImage.id)} alt={site.footerImage.alt} loading="lazy" decoding="async" />
        <div className={s.cardIn}>
          <div className={s.cardText}>
            <span className="t-over c-meta">Dites bonjour</span>
            <a href={`mailto:${site.email}`} className="t-over">{site.email}</a>
          </div>
          <CopyEmail className={s.copy} />
        </div>
      </div>
      <div className={`${s.legal} grid t-small`}>
        <p className={s.copyright}>{site.copyright}</p>
        <div className={s.links}>
          {legalNav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
          <span className={s.dot} aria-hidden="true" />
        </div>
      </div>
    </footer>
  );
}
